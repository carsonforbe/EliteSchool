import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CreditCard,
  CheckCircle,
  XCircle,
  Clock,
  Download,
  Filter,
  ArrowLeft,
  Receipt
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { api } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      const response = await api.get('/api/subscription/payments/');
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payment history:', error);
      toast.error('Failed to load payment history');
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-gray-500" />;
      case 'refunded':
        return <Receipt className="w-5 h-5 text-blue-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-700 bg-green-100';
      case 'failed':
        return 'text-red-700 bg-red-100';
      case 'pending':
        return 'text-yellow-700 bg-yellow-100';
      case 'cancelled':
        return 'text-gray-700 bg-gray-100';
      case 'refunded':
        return 'text-blue-700 bg-blue-100';
      default:
        return 'text-gray-700 bg-gray-100';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredPayments = payments.filter(payment => {
    if (filter === 'all') return true;
    return payment.status === filter;
  });

  const totalSpent = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + parseFloat(p.amount), 0);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFB27F] mx-auto"></div>
          <p className="mt-4 text-[#7A6A63]">Loading payment history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] text-[#3B2F2F] font-sans p-4">
      {/* Header */}
      <header className="max-w-6xl mx-auto flex items-center justify-between gap-6 mb-8">
        <button
          onClick={() => navigate('/subscription')}
          className="flex items-center gap-2 text-[#7A6A63] hover:text-[#8C4D26] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Subscription
        </button>
        <div className="text-2xl font-extrabold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
          Payment History
        </div>
        <div></div> {/* Spacer */}
      </header>

      <main className="max-w-6xl mx-auto space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-[#6E2C05]">{payments.length}</div>
            <div className="text-sm text-[#7A6A63]">Total Payments</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-green-600">
              {payments.filter(p => p.status === 'completed').length}
            </div>
            <div className="text-sm text-[#7A6A63]">Successful</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-[#A64F1F]">
              KES {totalSpent.toLocaleString()}
            </div>
            <div className="text-sm text-[#7A6A63]">Total Spent</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow">
            <div className="text-2xl font-bold text-[#6E2C05]">
              {payments.filter(p => p.status === 'pending').length}
            </div>
            <div className="text-sm text-[#7A6A63]">Pending</div>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl p-4 shadow">
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-[#7A6A63]" />
            <span className="font-semibold text-[#6E2C05]">Filter by Status:</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#FFD36E]"
            >
              <option value="all">All Payments</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="cancelled">Cancelled</option>
              <option value="refunded">Refunded</option>
            </select>
          </div>
        </div>

        {/* Payment List */}
        <div className="bg-white rounded-xl shadow overflow-hidden">
          {filteredPayments.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {filteredPayments.map((payment) => (
                <div key={payment.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {getStatusIcon(payment.status)}
                      <div>
                        <div className="font-semibold text-[#6E2C05]">
                          {payment.description || `${payment.subscription_type} subscription`}
                        </div>
                        <div className="text-sm text-[#7A6A63]">
                          {formatDate(payment.created_at)}
                        </div>
                        {payment.transaction_id && (
                          <div className="text-xs text-[#7A6A63] font-mono">
                            TXN: {payment.transaction_id}
                          </div>
                        )}
                        {payment.mpesa_receipt_number && (
                          <div className="text-xs text-[#7A6A63] font-mono">
                            Receipt: {payment.mpesa_receipt_number}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-bold text-[#A64F1F]">
                        KES {parseFloat(payment.amount).toLocaleString()}
                      </div>
                      <div className="text-sm text-[#7A6A63] capitalize">
                        via {payment.payment_method}
                      </div>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold mt-1 ${getStatusColor(payment.status)}`}>
                        {payment.status}
                      </span>
                    </div>
                  </div>

                  {payment.status === 'completed' && (
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => toast.success('Receipt download coming soon!')}
                        className="flex items-center gap-2 text-[#8C4D26] hover:text-[#A64F1F] text-sm font-semibold"
                      >
                        <Download className="w-4 h-4" />
                        Download Receipt
                      </button>
                      <button
                        onClick={() => toast.success('Support ticket created!')}
                        className="flex items-center gap-2 text-[#8C4D26] hover:text-[#A64F1F] text-sm font-semibold"
                      >
                        <Receipt className="w-4 h-4" />
                        Get Support
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#6E2C05] mb-2">No Payments Found</h3>
              <p className="text-[#7A6A63]">
                {filter === 'all'
                  ? "You haven't made any payments yet."
                  : `No ${filter} payments found.`
                }
              </p>
              {filter !== 'all' && (
                <button
                  onClick={() => setFilter('all')}
                  className="mt-4 text-[#8C4D26] hover:text-[#A64F1F] font-semibold"
                >
                  View All Payments
                </button>
              )}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="bg-gradient-to-r from-[#FFF1D9] to-[#FFF4E6] rounded-xl p-6">
          <h3 className="text-lg font-bold text-[#6E2C05] mb-4">Need Help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold text-[#6E2C05] mb-2">Payment Issues</h4>
              <p className="text-sm text-[#7A6A63] mb-3">
                Having trouble with a payment? Contact our support team.
              </p>
              <button
                onClick={() => toast.success('Support chat coming soon!')}
                className="bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Contact Support
              </button>
            </div>
            <div>
              <h4 className="font-semibold text-[#6E2C05] mb-2">Refund Policy</h4>
              <p className="text-sm text-[#7A6A63] mb-3">
                Learn about our refund policy and how to request refunds.
              </p>
              <button
                onClick={() => toast.success('Refund policy page coming soon!')}
                className="bg-[#FFE6D0] hover:bg-[#FFD9B3] text-[#8C4D26] font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                View Policy
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaymentHistory;
