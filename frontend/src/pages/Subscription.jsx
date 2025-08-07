import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Check, Crown, Star, Lock, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

// Initialize Stripe
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY || 'pk_test_your_publishable_key_here');

const SubscriptionForm = ({ onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  useEffect(() => {
    createPaymentIntent();
  }, []);

  const createPaymentIntent = async () => {
    try {
      const response = await axios.post('/api/subscription/create-payment-intent', {
        amount: 9.99
      });
      setClientSecret(response.data.client_secret);
    } catch (error) {
      console.error('Error creating payment intent:', error);
      toast.error('Failed to initialize payment. Please try again.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setLoading(true);

    const cardElement = elements.getElement(CardElement);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
      },
    });

    if (error) {
      console.error('Payment error:', error);
      toast.error(error.message);
    } else if (paymentIntent.status === 'succeeded') {
      try {
        await axios.post('/api/subscription/confirm-payment', {
          payment_intent_id: paymentIntent.id
        });
        toast.success('Subscription activated successfully!');
        onSuccess();
      } catch (error) {
        console.error('Error confirming subscription:', error);
        toast.error('Payment processed but subscription activation failed. Please contact support.');
      }
    }

    setLoading(false);
  };

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#424770',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#9e2146',
      },
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <CreditCard className="w-5 h-5 mr-2 text-lara-red" />
          Payment Information
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Details
            </label>
            <div className="p-3 border border-gray-300 rounded-md">
              <CardElement options={cardElementOptions} />
            </div>
          </div>

          <div className="flex items-center mb-6">
            <Lock className="w-4 h-4 text-green-600 mr-2" />
            <span className="text-sm text-gray-600">
              Your payment information is secure and encrypted
            </span>
          </div>

          <Button
            type="submit"
            disabled={!stripe || loading}
            className="w-full lara-red hover:bg-red-800 text-white"
          >
            {loading ? 'Processing...' : 'Subscribe for £9.99/month'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

const Subscription = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPaymentForm, setShowPaymentForm] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/subscription' } } });
      return;
    }

    fetchSubscriptionStatus();
  }, [isAuthenticated, navigate]);

  const fetchSubscriptionStatus = async () => {
    try {
      const response = await axios.get('/api/subscription/status');
      setSubscriptionStatus(response.data);
    } catch (error) {
      console.error('Error fetching subscription status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscriptionSuccess = () => {
    setShowPaymentForm(false);
    fetchSubscriptionStatus();
  };

  const handleCancelSubscription = async () => {
    if (window.confirm('Are you sure you want to cancel your subscription?')) {
      try {
        await axios.post('/api/subscription/cancel');
        toast.success('Subscription cancelled successfully');
        fetchSubscriptionStatus();
      } catch (error) {
        console.error('Error cancelling subscription:', error);
        toast.error('Failed to cancel subscription');
      }
    }
  };

  const benefits = [
    {
      icon: <Star className="w-5 h-5 text-lara-gold" />,
      title: "10% Discount on All Orders",
      description: "Save money on every single order you place"
    },
    {
      icon: <Crown className="w-5 h-5 text-lara-gold" />,
      title: "Priority Customer Support",
      description: "Get faster response times and dedicated support"
    },
    {
      icon: <Check className="w-5 h-5 text-lara-gold" />,
      title: "Early Access to New Menu Items",
      description: "Be the first to try our latest authentic dishes"
    },
    {
      icon: <Star className="w-5 h-5 text-lara-gold" />,
      title: "Special Event Catering Discounts",
      description: "Exclusive pricing for weddings, parties, and events"
    },
    {
      icon: <Check className="w-5 h-5 text-lara-gold" />,
      title: "Monthly Exclusive Recipes",
      description: "Learn to cook authentic dishes at home"
    },
    {
      icon: <Crown className="w-5 h-5 text-lara-gold" />,
      title: "VIP Treatment",
      description: "Special recognition and personalized service"
    }
  ];

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-lara-red mx-auto mb-4"></div>
          <p className="text-gray-600">Loading subscription information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Crown className="w-16 h-16 text-lara-gold mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Join Our VIP Subscription
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Get exclusive discounts, priority support, and special perks with our monthly subscription service
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {subscriptionStatus?.is_subscribed && subscriptionStatus?.is_active ? (
          // Active Subscription View
          <div className="space-y-8">
            <Card className="border-lara-gold bg-gradient-to-r from-lara-gold/10 to-lara-gold/5">
              <CardHeader>
                <CardTitle className="flex items-center text-lara-red">
                  <Crown className="w-6 h-6 mr-2" />
                  Active VIP Subscription
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-lg font-semibold text-lara-brown">
                      You're enjoying VIP benefits!
                    </p>
                    <p className="text-gray-600">
                      Your subscription is active and you're saving on every order.
                    </p>
                    {subscriptionStatus.subscription_end_date && (
                      <p className="text-sm text-gray-500 mt-2">
                        Next billing: {new Date(subscriptionStatus.subscription_end_date).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    Active
                  </Badge>
                </div>
                <div className="mt-6">
                  <Button
                    onClick={handleCancelSubscription}
                    variant="outline"
                    className="text-red-600 border-red-600 hover:bg-red-50"
                  >
                    Cancel Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3">
                      {benefit.icon}
                      <div>
                        <h3 className="font-semibold text-lara-brown mb-2">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          // Subscription Signup View
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Benefits Section */}
            <div>
              <h2 className="text-3xl font-bold text-lara-red mb-8">
                Why Subscribe?
              </h2>
              
              <div className="space-y-6 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 lara-gold rounded-full flex items-center justify-center">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lara-brown mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              <Card className="border-lara-gold">
                <CardContent className="p-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-lara-red mb-2">
                      Monthly VIP Subscription
                    </h3>
                    <div className="text-4xl font-bold text-lara-brown mb-2">
                      £9.99
                      <span className="text-lg font-normal text-gray-600">/month</span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Cancel anytime • No long-term commitment
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Section */}
            <div>
              <h2 className="text-3xl font-bold text-lara-red mb-8">
                Start Your VIP Experience
              </h2>

              {!showPaymentForm ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Crown className="w-16 h-16 text-lara-gold mx-auto mb-6" />
                    <h3 className="text-xl font-semibold text-lara-brown mb-4">
                      Ready to become a VIP member?
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Join thousands of satisfied customers who are saving money and enjoying exclusive benefits.
                    </p>
                    <Button
                      onClick={() => setShowPaymentForm(true)}
                      className="w-full lara-red hover:bg-red-800 text-white"
                    >
                      Subscribe Now - £9.99/month
                    </Button>
                    <p className="text-xs text-gray-500 mt-4">
                      Secure payment powered by Stripe
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <Elements stripe={stripePromise}>
                  <SubscriptionForm onSuccess={handleSubscriptionSuccess} />
                </Elements>
              )}

              {/* FAQ */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Frequently Asked Questions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-1">Can I cancel anytime?</h4>
                    <p className="text-gray-600 text-sm">
                      Yes, you can cancel your subscription at any time from your profile page.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">When do I get charged?</h4>
                    <p className="text-gray-600 text-sm">
                      You'll be charged £9.99 monthly on the same date you subscribed.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-1">How much can I save?</h4>
                    <p className="text-gray-600 text-sm">
                      With 10% off all orders, you'll save money from your very first order!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subscription;

