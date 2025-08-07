import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { User, ShoppingBag, CreditCard, Settings, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders/my-orders');
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please sign in</h2>
          <p className="text-gray-600">You need to be logged in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user.first_name}! Manage your account and view your orders.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Orders</span>
            </TabsTrigger>
            <TabsTrigger value="subscription" className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>Subscription</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      First Name
                    </label>
                    <p className="text-gray-900">{user.first_name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Last Name
                    </label>
                    <p className="text-gray-900">{user.last_name}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <p className="text-gray-900">{user.email}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Account Type
                    </label>
                    <Badge variant={user.is_admin ? "destructive" : "secondary"}>
                      {user.is_admin ? 'Administrator' : 'Customer'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Status</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Subscription Status
                    </label>
                    <Badge variant={user.is_subscribed ? "default" : "outline"}>
                      {user.is_subscribed ? 'Active Subscriber' : 'Not Subscribed'}
                    </Badge>
                  </div>
                  {user.is_subscribed && user.subscription_end_date && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Subscription Expires
                      </label>
                      <p className="text-gray-900">
                        {formatDate(user.subscription_end_date)}
                      </p>
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Total Orders
                    </label>
                    <p className="text-gray-900">{orders.length}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Order History</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-lara-red mx-auto"></div>
                    <p className="text-gray-600 mt-2">Loading orders...</p>
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-8">
                    <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">No orders yet</h3>
                    <p className="text-gray-500 mb-4">
                      You haven't placed any orders yet. Start exploring our delicious menu!
                    </p>
                    <Button className="lara-red hover:bg-red-800 text-white">
                      Browse Menu
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <Card key={order._id} className="border-l-4 border-l-lara-red">
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="font-semibold text-lg">Order #{order._id.slice(-8)}</h3>
                              <p className="text-gray-600 text-sm">
                                Placed on {formatDate(order.created_at)}
                              </p>
                            </div>
                            <div className="text-right">
                              <Badge className={getStatusColor(order.status)}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </Badge>
                              <p className="text-lg font-bold text-lara-red mt-1">
                                £{order.total_amount.toFixed(2)}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-2 mb-4">
                            <h4 className="font-medium text-gray-900">Items:</h4>
                            {order.items.map((item, index) => (
                              <div key={index} className="flex justify-between text-sm">
                                <span>{item.name} × {item.quantity}</span>
                                <span>£{(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="text-sm text-gray-600">
                              {order.status === 'pending' && 'Awaiting payment confirmation'}
                              {order.status === 'paid' && 'Payment confirmed, preparing your order'}
                              {order.status === 'processing' && 'Your order is being prepared'}
                              {order.status === 'completed' && 'Order delivered successfully'}
                              {order.status === 'cancelled' && 'Order was cancelled'}
                            </div>
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscription Tab */}
          <TabsContent value="subscription">
            <Card>
              <CardHeader>
                <CardTitle>Subscription Management</CardTitle>
              </CardHeader>
              <CardContent>
                {user.is_subscribed ? (
                  <div className="space-y-6">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h3 className="font-semibold text-green-800 mb-2">Active Subscription</h3>
                      <p className="text-green-700">
                        You're currently subscribed and enjoying exclusive discounts on all orders!
                      </p>
                      {user.subscription_end_date && (
                        <p className="text-sm text-green-600 mt-2">
                          Expires: {formatDate(user.subscription_end_date)}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold">Subscription Benefits:</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• 10% discount on all orders</li>
                        <li>• Priority customer support</li>
                        <li>• Early access to new menu items</li>
                        <li>• Special event catering discounts</li>
                      </ul>
                    </div>

                    <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                      Cancel Subscription
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="p-4 bg-lara-gold/10 border border-lara-gold rounded-lg">
                      <h3 className="font-semibold text-lara-brown mb-2">Subscribe for Exclusive Benefits</h3>
                      <p className="text-lara-brown">
                        Join our subscription service and enjoy amazing discounts and perks!
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold">What you'll get:</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• 10% discount on all orders</li>
                        <li>• Priority customer support</li>
                        <li>• Early access to new menu items</li>
                        <li>• Special event catering discounts</li>
                        <li>• Monthly exclusive recipes</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="font-semibold">Monthly Subscription</h4>
                          <p className="text-sm text-gray-600">Cancel anytime</p>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-lara-red">£9.99</span>
                          <span className="text-gray-600">/month</span>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full lara-red hover:bg-red-800 text-white">
                      Subscribe Now
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    Update Profile Information
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Change Password
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Notification Preferences
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    Privacy Settings
                  </Button>
                </CardContent>
              </Card>

              {user.is_admin && (
                <Card>
                  <CardHeader>
                    <CardTitle>Admin Tools</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full lara-red hover:bg-red-800 text-white">
                      Access Admin Dashboard
                    </Button>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle className="text-red-600">Danger Zone</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <Button variant="destructive">
                    Delete Account
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;

