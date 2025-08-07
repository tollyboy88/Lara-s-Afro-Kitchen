import React, { useState } from 'react';
import { Search, Package, Clock, CheckCircle, Truck, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import axios from 'axios';
import toast from 'react-hot-toast';

const TrackingOrder = () => {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      toast.error('Please enter an order ID');
      return;
    }

    setLoading(true);
    setNotFound(false);
    setOrder(null);

    try {
      const response = await axios.get(`/api/orders/track/${orderId}`);
      setOrder(response.data.order);
    } catch (error) {
      console.error('Error tracking order:', error);
      if (error.response?.status === 404) {
        setNotFound(true);
      } else {
        toast.error('Failed to track order. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'paid':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-purple-100 text-purple-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-5 h-5" />;
      case 'paid':
        return <CheckCircle className="w-5 h-5" />;
      case 'processing':
        return <Package className="w-5 h-5" />;
      case 'completed':
        return <Truck className="w-5 h-5" />;
      case 'cancelled':
        return <Package className="w-5 h-5" />;
      default:
        return <Package className="w-5 h-5" />;
    }
  };

  const getStatusMessage = (status) => {
    switch (status) {
      case 'pending':
        return 'Your order is pending payment confirmation. Please complete payment to proceed.';
      case 'paid':
        return 'Payment confirmed! Your order is being prepared by our kitchen team.';
      case 'processing':
        return 'Your delicious meal is being prepared with care. Almost ready for delivery!';
      case 'completed':
        return 'Your order has been delivered successfully. Enjoy your meal!';
      case 'cancelled':
        return 'This order has been cancelled. If you have questions, please contact us.';
      default:
        return 'Order status is being updated. Please check back soon.';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getProgressSteps = (status) => {
    const steps = [
      { key: 'pending', label: 'Order Placed', completed: true },
      { key: 'paid', label: 'Payment Confirmed', completed: ['paid', 'processing', 'completed'].includes(status) },
      { key: 'processing', label: 'Preparing Food', completed: ['processing', 'completed'].includes(status) },
      { key: 'completed', label: 'Delivered', completed: status === 'completed' }
    ];

    if (status === 'cancelled') {
      return [
        { key: 'pending', label: 'Order Placed', completed: true },
        { key: 'cancelled', label: 'Order Cancelled', completed: true }
      ];
    }

    return steps;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Package className="w-16 h-16 text-lara-gold mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Track Your Order</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Enter your order ID to see the real-time status of your delicious meal
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="w-5 h-5 mr-2 text-lara-red" />
              Enter Order Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-2">
                  Order ID
                </label>
                <Input
                  id="orderId"
                  type="text"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="Enter your order ID (e.g., 12345678)"
                  className="text-lg"
                />
                <p className="text-sm text-gray-500 mt-1">
                  You can find your order ID in your confirmation email or receipt
                </p>
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full lara-red hover:bg-red-800 text-white"
              >
                {loading ? 'Searching...' : 'Track Order'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Order Not Found */}
        {notFound && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-6 text-center">
              <Package className="w-16 h-16 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-red-800 mb-2">Order Not Found</h3>
              <p className="text-red-700 mb-6">
                We couldn't find an order with ID "{orderId}". Please check your order ID and try again.
              </p>
              <div className="space-y-2">
                <p className="text-sm text-red-600">Need help? Contact us:</p>
                <div className="flex justify-center space-x-4">
                  <Button
                    onClick={() => {
                      const message = encodeURIComponent(`Hi! I need help tracking my order ID: ${orderId}`);
                      window.open(`https://wa.me/07460838982?text=${message}`, '_blank');
                    }}
                    variant="outline"
                    size="sm"
                    className="text-green-600 border-green-600 hover:bg-green-50"
                  >
                    WhatsApp Support
                  </Button>
                  <Button
                    onClick={() => window.location.href = 'mailto:omolaraolokundun79@gmail.com?subject=Order Tracking Help'}
                    variant="outline"
                    size="sm"
                    className="text-lara-red border-lara-red hover:lara-red hover:text-white"
                  >
                    Email Support
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Order Details */}
        {order && (
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>Order #{order._id.slice(-8)}</CardTitle>
                    <p className="text-gray-600 mt-1">
                      Placed on {formatDate(order.created_at)}
                    </p>
                  </div>
                  <Badge className={getStatusColor(order.status)}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    {getStatusIcon(order.status)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lara-brown mb-1">
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {getStatusMessage(order.status)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progress Tracker */}
            <Card>
              <CardHeader>
                <CardTitle>Order Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getProgressSteps(order.status).map((step, index) => (
                    <div key={step.key} className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.completed 
                          ? 'bg-lara-red text-white' 
                          : 'bg-gray-200 text-gray-500'
                      }`}>
                        {step.completed ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <span className="text-sm font-bold">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${
                          step.completed ? 'text-lara-brown' : 'text-gray-500'
                        }`}>
                          {step.label}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Items */}
            <Card>
              <CardHeader>
                <CardTitle>Order Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                      <div>
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">£{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-4 border-t font-bold text-lg">
                    <span>Total</span>
                    <span className="text-lara-red">£{order.total_amount.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delivery Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-lara-red" />
                  Delivery Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-700">Estimated Delivery Time</p>
                    <p className="text-gray-600">45-60 minutes from order confirmation</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Delivery Method</p>
                    <p className="text-gray-600">Free delivery to your location</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Contact Information</p>
                    <div className="space-y-1">
                      <p className="text-sm text-lara-red">WhatsApp: 07460 838 982</p>
                      <p className="text-sm text-lara-red">WhatsApp: 07411 998 057</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Support */}
            <Card className="lara-brown text-white">
              <CardHeader>
                <CardTitle className="text-lara-gold">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">
                  If you have any questions about your order or need assistance, don't hesitate to contact us.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={() => {
                      const message = encodeURIComponent(`Hi! I have a question about my order #${order._id.slice(-8)}`);
                      window.open(`https://wa.me/07460838982?text=${message}`, '_blank');
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    WhatsApp Support
                  </Button>
                  <Button
                    onClick={() => window.location.href = `mailto:omolaraolokundun79@gmail.com?subject=Order Support - ${order._id.slice(-8)}`}
                    variant="outline"
                    className="text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
                  >
                    Email Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackingOrder;

