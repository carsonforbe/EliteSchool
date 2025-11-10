import requests
import base64
import json
from datetime import datetime
from django.conf import settings
from .models import Payment, Subscription
import logging

logger = logging.getLogger(__name__)

class MpesaIntegration:
    def __init__(self):
        self.business_shortcode = getattr(settings, 'MPESA_SHORTCODE', '174379')
        self.passkey = getattr(settings, 'MPESA_PASSKEY', '')
        self.consumer_key = getattr(settings, 'MPESA_CONSUMER_KEY', '')
        self.consumer_secret = getattr(settings, 'MPESA_CONSUMER_SECRET', '')
        self.base_url = 'https://sandbox.safaricom.co.ke' if getattr(settings, 'MPESA_SANDBOX', True) else 'https://api.safaricom.co.ke'

    def get_access_token(self):
        """Get M-Pesa access token"""
        try:
            auth = base64.b64encode(f"{self.consumer_key}:{self.consumer_secret}".encode()).decode()
            headers = {
                'Authorization': f'Basic {auth}',
                'Content-Type': 'application/json'
            }
            response = requests.get(f'{self.base_url}/oauth/v1/generate?grant_type=client_credentials', headers=headers)
            response.raise_for_status()
            return response.json()['access_token']
        except Exception as e:
            logger.error(f"Failed to get M-Pesa access token: {str(e)}")
            raise

    def initiate_stk_push(self, phone_number, amount, account_reference, transaction_desc):
        """Initiate STK Push for payment"""
        try:
            access_token = self.get_access_token()

            # Format phone number
            if phone_number.startswith('+254'):
                phone_number = phone_number[1:]
            elif phone_number.startswith('254'):
                pass
            elif phone_number.startswith('0'):
                phone_number = '254' + phone_number[1:]
            else:
                phone_number = '254' + phone_number

            # Generate timestamp
            timestamp = datetime.now().strftime('%Y%m%d%H%M%S')

            # Generate password
            password = base64.b64encode(f"{self.business_shortcode}{self.passkey}{timestamp}".encode()).decode()

            payload = {
                "BusinessShortCode": self.business_shortcode,
                "Password": password,
                "Timestamp": timestamp,
                "TransactionType": "CustomerPayBillOnline",
                "Amount": int(amount),
                "PartyA": phone_number,
                "PartyB": self.business_shortcode,
                "PhoneNumber": phone_number,
                "CallBackURL": getattr(settings, 'MPESA_CALLBACK_URL', 'https://yourdomain.com/api/mpesa/callback/'),
                "AccountReference": account_reference,
                "TransactionDesc": transaction_desc
            }

            headers = {
                'Authorization': f'Bearer {access_token}',
                'Content-Type': 'application/json'
            }

            response = requests.post(f'{self.base_url}/mpesa/stkpush/v1/processrequest', json=payload, headers=headers)
            response.raise_for_status()

            result = response.json()
            logger.info(f"M-Pesa STK Push initiated: {result}")

            return {
                'success': True,
                'checkout_request_id': result.get('CheckoutRequestID'),
                'response_code': result.get('ResponseCode'),
                'response_description': result.get('ResponseDescription'),
                'customer_message': result.get('CustomerMessage')
            }

        except requests.exceptions.RequestException as e:
            logger.error(f"M-Pesa STK Push request failed: {str(e)}")
            return {
                'success': False,
                'error': str(e)
            }
        except Exception as e:
            logger.error(f"M-Pesa STK Push error: {str(e)}")
            return {
                'success': False,
                'error': str(e)
            }

    def process_callback(self, callback_data):
        """Process M-Pesa callback"""
        try:
            # Extract callback data
            stk_callback = callback_data.get('Body', {}).get('stkCallback', {})

            if stk_callback.get('ResultCode') == 0:
                # Successful payment
                callback_metadata = stk_callback.get('CallbackMetadata', {}).get('Item', [])

                payment_data = {}
                for item in callback_metadata:
                    if item['Name'] == 'Amount':
                        payment_data['amount'] = item['Value']
                    elif item['Name'] == 'MpesaReceiptNumber':
                        payment_data['receipt_number'] = item['Value']
                    elif item['Name'] == 'TransactionDate':
                        payment_data['transaction_date'] = datetime.strptime(str(item['Value']), '%Y%m%d%H%M%S')
                    elif item['Name'] == 'PhoneNumber':
                        payment_data['phone_number'] = item['Value']

                # Update payment record
                checkout_request_id = stk_callback.get('CheckoutRequestID')
                try:
                    payment = Payment.objects.get(transaction_id=checkout_request_id)
                    payment.status = 'completed'
                    payment.mpesa_receipt_number = payment_data.get('receipt_number')
                    payment.mpesa_transaction_date = payment_data.get('transaction_date')
                    payment.save()

                    # Activate subscription if payment successful
                    if payment.subscription:
                        payment.subscription.status = 'active'
                        # Set end date based on subscription type
                        if payment.subscription.subscription_type == 'monthly':
                            payment.subscription.end_date = payment.subscription.start_date.replace(month=payment.subscription.start_date.month + 1)
                        elif payment.subscription.subscription_type == 'yearly':
                            payment.subscription.end_date = payment.subscription.start_date.replace(year=payment.subscription.start_date.year + 1)
                        payment.subscription.save()

                    logger.info(f"Payment {payment.id} completed successfully")
                    return {'success': True, 'message': 'Payment processed successfully'}

                except Payment.DoesNotExist:
                    logger.error(f"Payment with transaction_id {checkout_request_id} not found")
                    return {'success': False, 'error': 'Payment record not found'}

            else:
                # Failed payment
                result_desc = stk_callback.get('ResultDesc', 'Unknown error')
                checkout_request_id = stk_callback.get('CheckoutRequestID')

                try:
                    payment = Payment.objects.get(transaction_id=checkout_request_id)
                    payment.status = 'failed'
                    payment.save()
                    logger.info(f"Payment {payment.id} failed: {result_desc}")
                except Payment.DoesNotExist:
                    logger.error(f"Failed payment with transaction_id {checkout_request_id} not found")

                return {'success': False, 'error': result_desc}

        except Exception as e:
            logger.error(f"Error processing M-Pesa callback: {str(e)}")
            return {'success': False, 'error': str(e)}

    def check_payment_status(self, checkout_request_id):
        """Check payment status using STK Query"""
        try:
            access_token = self.get_access_token()
            timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
            password = base64.b64encode(f"{self.business_shortcode}{self.passkey}{timestamp}".encode()).decode()

            payload = {
                "BusinessShortCode": self.business_shortcode,
                "Password": password,
                "Timestamp": timestamp,
                "CheckoutRequestID": checkout_request_id
            }

            headers = {
                'Authorization': f'Bearer {access_token}',
                'Content-Type': 'application/json'
            }

            response = requests.post(f'{self.base_url}/mpesa/stkpushquery/v1/query', json=payload, headers=headers)
            response.raise_for_status()

            result = response.json()
            return {
                'success': True,
                'result_code': result.get('ResultCode'),
                'result_desc': result.get('ResultDesc'),
                'response_code': result.get('ResponseCode')
            }

        except Exception as e:
            logger.error(f"Error checking payment status: {str(e)}")
            return {
                'success': False,
                'error': str(e)
            }
