import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Phone,
  CreditCard,
  CheckCircle,
  AlertCircle,
  Clock,
  ArrowLeft,
  Smartphone
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const PaymentFlow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { api, user } = useAuth();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [checkoutRequestId, setCheckoutRequestId] = useState(null);
  const [pollingInterval, setPollingInterval] = useState(null);

  const plan = location.state?.plan;
  const planId = location.state?.planId;

  useEffect(() => {
    if (!plan || !planId) {
      navigate('/subscription');
      return;
    }
  }, [plan, planId, navigate]);

  const formatPhoneNumber = (number) => {
    // Remove any non-digit characters
    const cleaned = number.replace(/\D/g, '');

    // If it starts with 0, replace with 254
    if (cleaned.startsWith('0')) {
      return '254' + cleaned.slice(1);
    }

    // If it starts with +, remove it
    if (cleaned.startsWith('254')) {
      return cleaned;
    }

    // If it starts with 7, 1, or other, assume it's Kenyan and add 254
    if (cleaned.length === 9 && (cleaned.startsWith('7') || cleaned.startsWith('1'))) {
      return '254' + cleaned;
    }

    return cleaned;
  };

  const initiatePayment = async () => {
    if (!phoneNumber.trim()) {
      toast.error('Please enter your phone number');
      return;
    }

    const formattedPhone = formatPhoneNumber(phoneNumber);
    if (formattedPhone.length !== 12 || !formattedPhone.startsWith('254')) {
      toast.error('Please enter a valid Kenyan phone number');
      return;
    }

    setIsProcessing(true);
    try {
      const response = await api.post('/api/subscription/create/', {
        subscription_type: planId,
        phone_number: formattedPhone
      });

      if (response.data.checkout_request_id) {
        setCheckoutRequestId(response.data.checkout_request_id);
        setPaymentStatus('initiated');
        toast.success(response.data.customer_message || 'Payment initiated! Check your phone.');

        // Start polling for payment status
        startPolling(response.data.checkout_request_id);
      } else {
        throw new Error('Failed to initiate payment');
      }
    } catch (error) {
      console.error('Payment initiation error:', error);
      toast.error(error.response?.data?.error || 'Failed to initiate payment');
      setPaymentStatus('failed');
    } finally {
      setIsProcessing(false);
    }
  };

  const startPolling = (requestId) => {
    let attempts = 0;
    const maxAttempts = 60; // 2 minutes with 2-second intervals

    const poll = async () => {
      if (attempts >= maxAttempts) {
        setPaymentStatus('timeout');
        toast.error('Payment timeout. Please try again.');
        return;
      }

      try {
        const response = await api.post('/api/subscription/check-payment/', {
          checkout_request_id: requestId
        });

        const result = response.data;

        if (result.success) {
          if (result.result_code === '0') {
            setPaymentStatus('completed');
            toast.success('Payment completed successfully!');
            // Redirect to subscription page after success
            setTimeout(() => {
              navigate('/subscription');
            }, 2000);
            return;
          } else if (result.result_code === '1') {
            // Still processing
            attempts++;
            setTimeout(poll, 2000);
          } else {
            setPaymentStatus('failed');
            toast.error('Payment failed. Please try again.');
            return;
          }
        } else {
          setPaymentStatus('failed');
          toast.error(result.error || 'Payment verification failed');
          return;
        }
      } catch (error) {
        console.error('Polling error:', error);
        attempts++;
        setTimeout(poll, 2000);
      }
    };

    poll();
  };

  const resetPayment = () => {
    setPaymentStatus(null);
    setCheckoutRequestId(null);
    setPhoneNumber('');
  };

  if (!plan) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#6E2C05] mb-2">Invalid Plan</h2>
          <p className="text-[#7A6A63] mb-4">No subscription plan selected.</p>
          <button
            onClick={() => navigate('/subscription')}
            className="bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Go to Subscription
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] text-[#3B2F2F] font-sans p-4">
      {/* Header */}
      <header className="max-w-2xl mx-auto flex items-center justify-between gap-6 mb-8">
        <button
          onClick={() => navigate('/subscription')}
          className="flex items-center gap-2 text-[#7A6A63] hover:text-[#8C4D26] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Plans
        </button>
        <div className="text-xl font-bold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
          Complete Payment
        </div>
        <div></div> {/* Spacer */}
      </header>

      <main className="max-w-2xl mx-auto">
        {/* Plan Summary */}
        <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
          <h2 className="text-xl font-bold text-[#6E2C05] mb-4">Plan Summary</h2>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-[#6E2C05]">{plan.name}</h3>
              <p className="text-sm text-[#7A6A63]">One-time payment</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-[#A64F1F]">
                KES {plan.price.toLocaleString()}
              </div>
              <div className="text-sm text-[#7A6A63]">/{plan.period}</div>
            </div>
          </div>
        </div>

        {/* Payment Status */}
        {paymentStatus && (
          <div className={`rounded-xl p-6 mb-6 ${
            paymentStatus === 'completed'
              ? 'bg-green-50 border border-green-200'
              : paymentStatus === 'failed'
              ? 'bg-red-50 border border-red-200'
              : paymentStatus === 'timeout'
              ? 'bg-yellow-50 border border-yellow-200'
              : 'bg-blue-50 border border-blue-200'
          }`}>
            <div className="flex items-center gap-3">
              {paymentStatus === 'completed' ? (
                <CheckCircle className="w-6 h-6 text-green-600" />
              ) : paymentStatus === 'failed' ? (
                <AlertCircle className="w-6 h-6 text-red-600" />
              ) : paymentStatus === 'timeout' ? (
                <Clock className="w-6 h-6 text-yellow-600" />
              ) : (
                <Clock className="w-6 h-6 text-blue-600" />
              )}
              <div>
                <h3 className={`font-semibold ${
                  paymentStatus === 'completed'
                    ? 'text-green-700'
                    : paymentStatus === 'failed'
                    ? 'text-red-700'
                    : paymentStatus === 'timeout'
                    ? 'text-yellow-700'
                    : 'text-blue-700'
                }`}>
                  {paymentStatus === 'completed' && 'Payment Successful!'}
                  {paymentStatus === 'failed' && 'Payment Failed'}
                  {paymentStatus === 'timeout' && 'Payment Timeout'}
                  {paymentStatus === 'initiated' && 'Payment Initiated'}
                </h3>
                <p className={`text-sm mt-1 ${
                  paymentStatus === 'completed'
                    ? 'text-green-600'
                    : paymentStatus === 'failed'
                    ? 'text-red-600'
                    : paymentStatus === 'timeout'
                    ? 'text-yellow-600'
                    : 'text-blue-600'
                }`}>
                  {paymentStatus === 'completed' && 'Your subscription is now active. Redirecting...'}
                  {paymentStatus === 'failed' && 'Please try again or contact support.'}
                  {paymentStatus === 'timeout' && 'Payment took too long. Please try again.'}
                  {paymentStatus === 'initiated' && 'Please check your phone and complete the payment.'}
                </p>
              </div>
            </div>

            {(paymentStatus === 'failed' || paymentStatus === 'timeout') && (
              <button
                onClick={resetPayment}
                className="mt-4 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Try Again
              </button>
            )}
          </div>
        )}

        {/* Payment Form */}
        {!paymentStatus || paymentStatus === 'failed' || paymentStatus === 'timeout' ? (
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center justify-center w-12 h-12 bg-[#FFF9F7] rounded-lg">
                <Smartphone className="w-6 h-6 text-[#A64F1F]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#6E2C05]">M-Pesa Payment</h2>
                <p className="text-sm text-[#7A6A63]">Secure payment via M-Pesa STK Push</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#6E2C05] mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#7A6A63]" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="0712345678 or 254712345678"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFD36E] focus:border-transparent"
                    disabled={isProcessing}
                  />
                </div>
                <p className="text-xs text-[#7A6A63] mt-1">
                  Enter your M-Pesa registered phone number
                </p>
              </div>

              <button
                onClick={initiatePayment}
                disabled={isProcessing || !phoneNumber.trim()}
                className={`w-full py-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                  isProcessing || !phoneNumber.trim()
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e]'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Pay KES {plan.price.toLocaleString()} via M-Pesa
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 p-4 bg-[#FFF8E6] rounded-lg">
              <h4 className="font-semibold text-[#6E2C05] mb-2">How it works:</h4>
              <ol className="text-sm text-[#7A6A63] space-y-1">
                <li>1. Enter your M-Pesa phone number</li>
                <li>2. Click "Pay via M-Pesa" to initiate payment</li>
                <li>3. Check your phone for the STK Push notification</li>
                <li>4. Enter your M-Pesa PIN to complete payment</li>
                <li>5. Your subscription will be activated immediately</li>
              </ol>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default PaymentFlow;
