import React from 'react';
import { Shield, Clock, AlertCircle, CheckCircle, Phone, Mail } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const RefundPolicy = () => {
  const openWhatsApp = (number) => {
    const message = encodeURIComponent("Hi! I need help with a refund request.");
    window.open(`https://wa.me/${number.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="w-16 h-16 text-lara-gold mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Refund Policy</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            We stand behind our food quality and service. Learn about our fair and transparent refund policy.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Overview */}
        <Card className="mb-8 border-lara-gold">
          <CardHeader>
            <CardTitle className="flex items-center text-lara-red">
              <CheckCircle className="w-6 h-6 mr-2" />
              Quick Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lara-brown mb-2">Regular Orders</h3>
                <p className="text-gray-600 text-sm">
                  Cancellations within 2 hours of placing order qualify for full refund
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lara-brown mb-2">Event Catering</h3>
                <p className="text-gray-600 text-sm">
                  Cancellations 24+ hours in advance qualify for full refund
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Policy */}
        <div className="space-y-8">
          {/* Regular Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-lara-red" />
                Regular Food Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lara-brown mb-2">Cancellation Window</h3>
                <p className="text-gray-700 mb-4">
                  You may cancel your order and receive a full refund if you cancel within 
                  <strong> 2 hours</strong> of placing your order, provided that food preparation has not yet begun.
                </p>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-green-800 mb-1">Full Refund Eligible</h4>
                      <ul className="text-green-700 text-sm space-y-1">
                        <li>• Order cancelled within 2 hours</li>
                        <li>• Food preparation has not started</li>
                        <li>• Payment will be refunded to original payment method</li>
                        <li>• Refund processed within 3-5 business days</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-lara-brown mb-2">After Preparation Begins</h3>
                <p className="text-gray-700 mb-4">
                  Once food preparation has begun (typically 2+ hours after order placement), 
                  cancellations are generally not eligible for refunds. However, we may offer:
                </p>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Store credit for future orders
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Partial refund on a case-by-case basis
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Rescheduling of order delivery
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Event Catering */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2 text-lara-red" />
                Event Catering Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lara-brown mb-2">Advance Cancellation</h3>
                <p className="text-gray-700 mb-4">
                  For catering events, we require advance notice for cancellations to ensure fair 
                  compensation for preparation time and ingredient procurement.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-800 mb-2">24+ Hours Notice</h4>
                    <ul className="text-green-700 text-sm space-y-1">
                      <li>• 100% full refund</li>
                      <li>• No cancellation fees</li>
                      <li>• Processed within 3-5 business days</li>
                    </ul>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <h4 className="font-semibold text-yellow-800 mb-2">12-24 Hours Notice</h4>
                    <ul className="text-yellow-700 text-sm space-y-1">
                      <li>• 50% refund available</li>
                      <li>• Covers ingredient costs</li>
                      <li>• Case-by-case evaluation</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-red-600 mr-2 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-red-800 mb-1">Less than 12 Hours Notice</h4>
                    <p className="text-red-700 text-sm">
                      Cancellations with less than 12 hours notice are generally not eligible for refunds, 
                      as ingredients have been purchased and preparation has likely begun. We may offer 
                      store credit or rescheduling options where possible.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quality Issues */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-lara-red" />
                Quality Issues & Complaints
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                We take food quality seriously. If you're not satisfied with your order due to quality issues, 
                we want to make it right.
              </p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lara-brown mb-2">What We Cover</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-1 flex-shrink-0" />
                      Food delivered cold or at incorrect temperature
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-1 flex-shrink-0" />
                      Incorrect items or missing items from order
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-1 flex-shrink-0" />
                      Food quality issues (undercooked, overcooked, spoiled)
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-green-600 mr-2 mt-1 flex-shrink-0" />
                      Delivery significantly delayed without notice
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-lara-brown mb-2">Resolution Options</h3>
                  <ul className="text-gray-700 space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Full refund for affected items
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Replacement order at no charge
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Store credit for future orders
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Partial refund based on issue severity
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Refund Process */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="w-5 h-5 mr-2 text-lara-red" />
                How to Request a Refund
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 lara-gold rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-lara-brown font-bold">1</span>
                  </div>
                  <h3 className="font-semibold text-lara-brown mb-2">Contact Us</h3>
                  <p className="text-gray-600 text-sm">
                    Reach out via WhatsApp, email, or through our website within the eligible timeframe
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 lara-gold rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-lara-brown font-bold">2</span>
                  </div>
                  <h3 className="font-semibold text-lara-brown mb-2">Provide Details</h3>
                  <p className="text-gray-600 text-sm">
                    Share your order number, reason for refund, and any relevant photos if applicable
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 lara-gold rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-lara-brown font-bold">3</span>
                  </div>
                  <h3 className="font-semibold text-lara-brown mb-2">Get Resolution</h3>
                  <p className="text-gray-600 text-sm">
                    We'll review your request and provide a resolution within 24 hours
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mt-6">
                <h4 className="font-semibold text-lara-brown mb-2">Required Information</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Order number or confirmation details</li>
                  <li>• Date and time of order</li>
                  <li>• Specific reason for refund request</li>
                  <li>• Photos (if quality issue)</li>
                  <li>• Your contact information</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="lara-brown text-white">
            <CardHeader>
              <CardTitle className="text-lara-gold">Need Help with a Refund?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 mb-6">
                Our customer service team is here to help resolve any issues quickly and fairly. 
                Contact us through any of these methods:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Phone className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">WhatsApp</h3>
                  <div className="space-y-2">
                    <Button
                      onClick={() => openWhatsApp('07460838982')}
                      variant="outline"
                      size="sm"
                      className="w-full text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
                    >
                      07460 838 982
                    </Button>
                    <Button
                      onClick={() => openWhatsApp('07411998057')}
                      variant="outline"
                      size="sm"
                      className="w-full text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
                    >
                      07411 998 057
                    </Button>
                  </div>
                </div>

                <div className="text-center">
                  <Mail className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Email</h3>
                  <Button
                    onClick={() => window.location.href = 'mailto:omolaraolokundun79@gmail.com?subject=Refund Request'}
                    variant="outline"
                    size="sm"
                    className="w-full text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
                  >
                    Send Email
                  </Button>
                </div>

                <div className="text-center">
                  <Clock className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Response Time</h3>
                  <p className="text-gray-300 text-sm">
                    We respond to all refund requests within 24 hours during business hours
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            This refund policy was last updated on January 1, 2025. We reserve the right to update 
            this policy at any time. Current customers will be notified of any significant changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;

