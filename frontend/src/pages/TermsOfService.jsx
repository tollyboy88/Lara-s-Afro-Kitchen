import React from 'react';
import { FileText, Scale, AlertTriangle, Shield, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const TermsOfService = () => {
  const openWhatsApp = (number) => {
    const message = encodeURIComponent("Hi! I have a question about your terms of service.");
    window.open(`https://wa.me/${number.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Scale className="w-16 h-16 text-lara-gold mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms of Service</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Please read these terms carefully before using our services. By using our website and services, you agree to these terms.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Last Updated */}
        <div className="mb-8 text-center">
          <p className="text-gray-600">
            <strong>Last Updated:</strong> January 1, 2025
          </p>
        </div>

        {/* Introduction */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <FileText className="w-5 h-5 mr-2 text-lara-red" />
              Agreement to Terms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              These Terms of Service ("Terms") govern your use of Lara's Afro Caribbean Kitchen's website, 
              mobile application, and services (collectively, the "Service") operated by Lara's Afro Caribbean Kitchen ("we," "us," or "our").
            </p>
            <p className="text-gray-700">
              By accessing or using our Service, you agree to be bound by these Terms. If you disagree with 
              any part of these terms, then you may not access the Service.
            </p>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-start">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                <p className="text-yellow-800 text-sm">
                  <strong>Important:</strong> These terms include important information about your legal rights, 
                  remedies, and obligations. Please read them carefully.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Description */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Our Services</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              Lara's Afro Caribbean Kitchen provides:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-lara-brown mb-2">Food Services</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Authentic West African and Caribbean cuisine</li>
                  <li>• Online ordering and delivery</li>
                  <li>• Event catering services</li>
                  <li>• Custom meal preparation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lara-brown mb-2">Digital Services</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Website and mobile ordering platform</li>
                  <li>• Customer account management</li>
                  <li>• VIP subscription service</li>
                  <li>• Customer support and chat services</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Accounts */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>User Accounts and Registration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Account Creation</h3>
              <p className="text-gray-700 mb-3">
                To place orders and access certain features, you must create an account. When creating an account, you agree to:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Provide accurate, current, and complete information
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Maintain and update your information to keep it accurate
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Keep your password secure and confidential
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Be responsible for all activities under your account
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Account Termination</h3>
              <p className="text-gray-700">
                We reserve the right to suspend or terminate your account if you violate these Terms or engage in 
                fraudulent, abusive, or illegal activities.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Orders and Payments */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Orders and Payments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Order Process</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-lara-brown mb-2">1. Order Placement</h4>
                  <p className="text-gray-700 text-sm">
                    Orders can be placed through our website or WhatsApp. All orders require confirmation.
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-lara-brown mb-2">2. Payment Processing</h4>
                  <p className="text-gray-700 text-sm">
                    Payments are processed securely through Stripe. We accept major credit/debit cards.
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-lara-brown mb-2">3. Order Fulfillment</h4>
                  <p className="text-gray-700 text-sm">
                    Orders are prepared fresh and delivered within our estimated timeframe.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Pricing and Availability</h3>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  All prices are in British Pounds (GBP) and include applicable taxes
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Prices may change without notice, but confirmed orders honor the original price
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Menu items are subject to availability and seasonal changes
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  We reserve the right to limit quantities and refuse orders
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Delivery and Catering */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Delivery and Catering Services</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Delivery Terms</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Service Area</h4>
                  <p className="text-gray-700 text-sm">
                    We deliver within London and surrounding areas. Delivery availability may vary by location.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Delivery Times</h4>
                  <p className="text-gray-700 text-sm">
                    Estimated delivery time is 45-60 minutes. Times may vary during peak hours or adverse weather.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Delivery Fees</h4>
                  <p className="text-gray-700 text-sm">
                    We offer free delivery on all orders. No minimum order value required.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Delivery Requirements</h4>
                  <p className="text-gray-700 text-sm">
                    Someone must be available to receive the order. We may require ID verification for certain orders.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Catering Services</h3>
              <p className="text-gray-700 mb-3">
                For event catering, additional terms apply:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Advance booking required (minimum 24-48 hours)
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Custom quotes provided based on event size and requirements
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Deposit may be required for large events
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Cancellation policies apply (see Refund Policy)
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Subscription Service */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>VIP Subscription Service</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Subscription Terms</h3>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Monthly subscription fee of £9.99, billed automatically
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Benefits include 10% discount on all orders and priority support
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Subscription automatically renews unless cancelled
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Can be cancelled at any time from your account settings
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  No refunds for partial months, but benefits continue until end of billing period
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* User Conduct */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2 text-lara-red" />
              User Conduct and Prohibited Uses
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              You agree not to use our Service for any unlawful purpose or in any way that could damage, 
              disable, overburden, or impair our Service. Prohibited activities include:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-red-700 mb-2">Prohibited Actions</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Fraudulent or unauthorized transactions</li>
                  <li>• Harassment of staff or other customers</li>
                  <li>• Attempting to hack or disrupt our systems</li>
                  <li>• Sharing false or misleading information</li>
                  <li>• Violating intellectual property rights</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-red-700 mb-2">Consequences</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Account suspension or termination</li>
                  <li>• Cancellation of pending orders</li>
                  <li>• Legal action if necessary</li>
                  <li>• Reporting to relevant authorities</li>
                  <li>• Permanent ban from our services</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Intellectual Property */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Intellectual Property Rights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Our Content</h3>
              <p className="text-gray-700 mb-3">
                All content on our website, including but not limited to text, graphics, logos, images, recipes, 
                and software, is the property of Lara's Afro Caribbean Kitchen and is protected by copyright, 
                trademark, and other intellectual property laws.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Limited License</h3>
              <p className="text-gray-700 mb-3">
                We grant you a limited, non-exclusive, non-transferable license to access and use our Service 
                for personal, non-commercial purposes only.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lara-brown mb-3">User Content</h3>
              <p className="text-gray-700">
                By submitting reviews, comments, or other content to our Service, you grant us a worldwide, 
                royalty-free license to use, reproduce, and display such content in connection with our business.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Disclaimers and Limitations */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-lara-red" />
              Disclaimers and Limitation of Liability
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">Service Disclaimer</h4>
              <p className="text-red-700 text-sm">
                Our Service is provided "as is" and "as available" without warranties of any kind. We do not 
                guarantee that our Service will be uninterrupted, secure, or error-free.
              </p>
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">Food Safety</h4>
              <p className="text-yellow-700 text-sm">
                While we maintain high food safety standards, we cannot guarantee that our food will be suitable 
                for individuals with specific allergies or dietary restrictions. Please inform us of any allergies 
                when placing your order.
              </p>
            </div>

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Limitation of Liability</h4>
              <p className="text-blue-700 text-sm">
                Our liability for any damages arising from your use of our Service is limited to the amount 
                you paid for the specific order or service that gave rise to the claim.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Changes to Terms */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Changes to Terms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              We reserve the right to modify these Terms at any time. We will notify users of significant 
              changes by posting the updated Terms on our website and updating the "Last Updated" date.
            </p>
            <p className="text-gray-700">
              Your continued use of our Service after any changes constitutes acceptance of the new Terms. 
              If you do not agree to the modified Terms, you must stop using our Service.
            </p>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="lara-brown text-white">
          <CardHeader>
            <CardTitle className="text-lara-gold">Questions About These Terms?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6">
              If you have any questions about these Terms of Service, please contact us:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Mail className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Email</h3>
                <Button
                  onClick={() => window.location.href = 'mailto:omolaraolokundun79@gmail.com?subject=Terms of Service Inquiry'}
                  variant="outline"
                  size="sm"
                  className="w-full text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
                >
                  Send Email
                </Button>
              </div>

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
                </div>
              </div>

              <div className="text-center">
                <Scale className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Legal Compliance</h3>
                <p className="text-gray-300 text-sm">
                  These terms are governed by the laws of England and Wales.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            These Terms of Service were last updated on January 1, 2025. By continuing to use our services, 
            you acknowledge that you have read, understood, and agree to be bound by these terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

