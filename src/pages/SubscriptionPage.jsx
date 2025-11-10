import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  Calendar,
  CreditCard,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Star,
  Zap,
  Shield
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const SubscriptionPage = () => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [isChanging, setIsChanging] = useState(false);
  const { api, user } = useAuth();
  const navigate = useNavigate();

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      price: 650,
      period: 'month',
      features: [
        'Access to all courses',
        'Interactive lessons',
        'Progress tracking',
        'Certificate of completion',
        'Mobile app access'
      ],
      popular: false,
      icon: <Calendar className="w-6 h-6" />
    },
    {
      id: 'yearly',
      name: 'Yearly Plan',
      price: 6500,
      period: 'year',
      features: [
        'All monthly features',
        'Priority support',
        'Offline downloads',
        'Advanced analytics',
        'Family sharing (up to 3 accounts)'
      ],
      popular: true,
      icon: <Star className="w-6 h-6" />,
      savings: 'Save KES 1,300'
    },
    {
      id: 'lifetime',
      name: 'Lifetime Access',
      price: 15000,
      period: 'lifetime',
      features: [
        'All yearly features',
        'Lifetime updates',
        'Exclusive content',
        'VIP community access',
        'Personal mentorship sessions'
      ],
      popular: false,
      icon: <Crown className="w-6 h-6" />
    }
  ];

  useEffect(() => {
    fetchSubscription();
  }, []);

  const fetchSubscription = async () => {
    try {
      const response = await api.get('/api/subscription/');
      setSubscription(response.data);
    } catch (error) {
      console.error('Error fetching subscription:', error);
      toast.error('Failed to load subscription details');
    } finally {
      setLoading(false);
    }
  };

  const handlePlanChange = async (planId) => {
    if (subscription?.subscription_type === planId) return;

    setIsChanging(true);
    try {
      // Navigate to payment flow with selected plan
      navigate('/payment', {
        state: {
          planId,
          plan: plans.find(p => p.id === planId)
        }
      });
    } catch (error) {
      console.error('Error changing plan:', error);
      toast.error('Failed to initiate plan change');
    } finally {
      setIsChanging(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      case 'expired': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FFB27F] mx-auto"></div>
          <p className="mt-4 text-[#7A6A63]">Loading subscription details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8EF] to-[#FFF1DE] text-[#3B2F2F] font-sans p-4">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-extrabold bg-gradient-to-r from-[#A64F1F] to-[#6E2C05] bg-clip-text text-transparent">
            Subscription Management
          </div>
        </div>
        <button
          onClick={() => navigate('/payment-history')}
          className="flex items-center gap-2 bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e] font-semibold px-4 py-2 rounded-lg transition-colors"
        >
          <CreditCard className="w-4 h-4" />
          Payment History
        </button>
      </header>

      <main className="max-w-7xl mx-auto space-y-8">
        {/* Current Subscription Status */}
        {subscription && (
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-[#6E2C05]">Current Subscription</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(subscription.status)}`}>
                {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#6E2C05] capitalize">
                  {subscription.subscription_type}
                </div>
                <div className="text-sm text-[#7A6A63]">Plan Type</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#6E2C05]">
                  {formatDate(subscription.start_date)}
                </div>
                <div className="text-sm text-[#7A6A63]">Start Date</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#6E2C05]">
                  {subscription.end_date ? formatDate(subscription.end_date) : 'Never'}
                </div>
                <div className="text-sm text-[#7A6A63]">End Date</div>
              </div>
            </div>

            {subscription.status === 'active' && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">Active Subscription</span>
                </div>
                <p className="text-sm text-green-600 mt-1">
                  You have full access to all premium features and courses.
                </p>
              </div>
            )}

            {subscription.status === 'inactive' && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-2 text-yellow-700">
                  <AlertCircle className="w-5 h-5" />
                  <span className="font-semibold">Inactive Subscription</span>
                </div>
                <p className="text-sm text-yellow-600 mt-1">
                  Your subscription is inactive. Renew to continue accessing premium content.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Subscription Plans */}
        <div>
          <h2 className="text-2xl font-bold text-[#6E2C05] mb-6">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-xl p-6 shadow-lg transition-all duration-300 hover:shadow-xl ${
                  plan.popular ? 'ring-2 ring-[#FFD36E] transform scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#FFD36E] text-[#5b3b1e] px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-[#FFF9F7] rounded-lg mx-auto mb-3">
                    {plan.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#6E2C05]">{plan.name}</h3>
                  <div className="text-3xl font-bold text-[#A64F1F] mt-2">
                    KES {plan.price.toLocaleString()}
                    <span className="text-sm font-normal text-[#7A6A63]">/{plan.period}</span>
                  </div>
                  {plan.savings && (
                    <div className="text-sm text-green-600 font-semibold mt-1">
                      {plan.savings}
                    </div>
                  )}
                </div>

                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-[#7A6A63]">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePlanChange(plan.id)}
                  disabled={isChanging || subscription?.subscription_type === plan.id}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    subscription?.subscription_type === plan.id
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : plan.popular
                      ? 'bg-[#FFD36E] hover:bg-[#FFC94D] text-[#5b3b1e]'
                      : 'bg-[#FFE6D0] hover:bg-[#FFD9B3] text-[#8C4D26]'
                  }`}
                >
                  {subscription?.subscription_type === plan.id ? (
                    'Current Plan'
                  ) : isChanging ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      {subscription?.status === 'active' ? 'Upgrade' : 'Subscribe'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-[#FFF1D9] to-[#FFF4E6] rounded-xl p-8">
          <h2 className="text-2xl font-bold text-[#6E2C05] mb-6 text-center">Why Choose Premium?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-[#FFD36E] rounded-full mx-auto mb-4">
                <Zap className="w-8 h-8 text-[#5b3b1e]" />
              </div>
              <h3 className="font-bold text-[#6E2C05] mb-2">Accelerated Learning</h3>
              <p className="text-sm text-[#7A6A63]">
                Access advanced interactive lessons and personalized learning paths.
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-[#FFD36E] rounded-full mx-auto mb-4">
                <Shield className="w-8 h-8 text-[#5b3b1e]" />
              </div>
              <h3 className="font-bold text-[#6E2C05] mb-2">Secure & Private</h3>
              <p className="text-sm text-[#7A6A63]">
                Your data is protected with enterprise-grade security measures.
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 bg-[#FFD36E] rounded-full mx-auto mb-4">
                <Star className="w-8 h-8 text-[#5b3b1e]" />
              </div>
              <h3 className="font-bold text-[#6E2C05] mb-2">Expert Support</h3>
              <p className="text-sm text-[#7A6A63]">
                Get help from our team of education experts whenever you need it.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SubscriptionPage;
