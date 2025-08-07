import React from 'react';
import { Shield, Eye, Lock, Database, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

const PrivacyPolicy = () => {
  const openWhatsApp = (number) => {
    const message = encodeURIComponent("Hi! I have a question about your privacy policy.");
    window.open(`https://wa.me/${number.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="w-16 h-16 text-lara-gold mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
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
              <Eye className="w-5 h-5 mr-2 text-lara-red" />
              Introduction
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              At Lara's Afro Caribbean Kitchen, we are committed to protecting your privacy and ensuring 
              the security of your personal information. This Privacy Policy explains how we collect, 
              use, disclose, and safeguard your information when you visit our website, use our services, 
              or interact with us.
            </p>
            <p className="text-gray-700">
              By using our website and services, you consent to the collection and use of your information 
              as described in this Privacy Policy. If you do not agree with our policies and practices, 
              please do not use our services.
            </p>
          </CardContent>
        </Card>

        {/* Information We Collect */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="w-5 h-5 mr-2 text-lara-red" />
              Information We Collect
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Personal Information</h3>
              <p className="text-gray-700 mb-3">
                We collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Create an account on our website
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Place an order for food or catering services
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Subscribe to our VIP membership
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Contact us through our website, email, or WhatsApp
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Participate in surveys or promotional activities
                </li>
              </ul>
              
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lara-brown mb-2">This may include:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
                  <div>• Name and contact information</div>
                  <div>• Email address and phone number</div>
                  <div>• Delivery address</div>
                  <div>• Payment information</div>
                  <div>• Order history and preferences</div>
                  <div>• Communication preferences</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lara-brown mb-3">Automatically Collected Information</h3>
              <p className="text-gray-700 mb-3">
                When you visit our website, we may automatically collect certain information about your device and usage:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  IP address and browser information
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Pages visited and time spent on our website
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Device type and operating system
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-lara-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Referring website or search terms
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* How We Use Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lock className="w-5 h-5 mr-2 text-lara-red" />
              How We Use Your Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              We use the information we collect for various purposes, including:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-lara-brown mb-2">Service Delivery</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Process and fulfill your orders</li>
                  <li>• Manage your account and subscriptions</li>
                  <li>• Provide customer support</li>
                  <li>• Send order confirmations and updates</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-lara-brown mb-2">Communication</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Respond to your inquiries</li>
                  <li>• Send promotional offers (with consent)</li>
                  <li>• Notify you of service updates</li>
                  <li>• Conduct surveys and feedback collection</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-lara-brown mb-2">Business Operations</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Improve our website and services</li>
                  <li>• Analyze usage patterns and preferences</li>
                  <li>• Prevent fraud and ensure security</li>
                  <li>• Comply with legal obligations</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-lara-brown mb-2">Marketing</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Personalize your experience</li>
                  <li>• Send relevant offers and updates</li>
                  <li>• Conduct market research</li>
                  <li>• Develop new products and services</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Information Sharing */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Information Sharing and Disclosure</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, 
              except in the following circumstances:
            </p>
            
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Service Providers</h4>
                <p className="text-blue-700 text-sm">
                  We may share information with trusted third-party service providers who assist us in operating 
                  our website, conducting business, or serving you (e.g., payment processors, delivery services).
                </p>
              </div>
              
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h4 className="font-semibold text-yellow-800 mb-2">Legal Requirements</h4>
                <p className="text-yellow-700 text-sm">
                  We may disclose information when required by law, court order, or government regulation, 
                  or to protect our rights, property, or safety.
                </p>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Business Transfers</h4>
                <p className="text-green-700 text-sm">
                  In the event of a merger, acquisition, or sale of assets, your information may be transferred 
                  as part of the business transaction.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Data Security */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2 text-lara-red" />
              Data Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              We implement appropriate technical and organizational security measures to protect your personal 
              information against unauthorized access, alteration, disclosure, or destruction.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lara-brown mb-2">Technical Measures</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• SSL encryption for data transmission</li>
                  <li>• Secure payment processing via Stripe</li>
                  <li>• Regular security updates and monitoring</li>
                  <li>• Access controls and authentication</li>
                </ul>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lara-brown mb-2">Organizational Measures</h4>
                <ul className="text-gray-700 text-sm space-y-1">
                  <li>• Limited access to personal data</li>
                  <li>• Employee training on data protection</li>
                  <li>• Regular security assessments</li>
                  <li>• Incident response procedures</li>
                </ul>
              </div>
            </div>
            
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">
                <strong>Important:</strong> While we strive to protect your personal information, no method of 
                transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Your Rights */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Rights and Choices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              You have certain rights regarding your personal information:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 lara-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lara-brown text-xs font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lara-brown">Access and Correction</h4>
                  <p className="text-gray-700 text-sm">
                    You can access and update your personal information through your account settings 
                    or by contacting us directly.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 lara-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lara-brown text-xs font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lara-brown">Data Deletion</h4>
                  <p className="text-gray-700 text-sm">
                    You can request deletion of your personal information, subject to legal and business requirements.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 lara-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lara-brown text-xs font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lara-brown">Marketing Communications</h4>
                  <p className="text-gray-700 text-sm">
                    You can opt out of marketing communications at any time by following the unsubscribe 
                    instructions in our emails or contacting us.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 lara-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-lara-brown text-xs font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold text-lara-brown">Data Portability</h4>
                  <p className="text-gray-700 text-sm">
                    You can request a copy of your personal information in a structured, machine-readable format.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cookies and Tracking */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Cookies and Tracking Technologies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">
              We use cookies and similar tracking technologies to enhance your experience on our website:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lara-brown mb-2">Essential Cookies</h4>
                <p className="text-gray-700 text-sm">
                  Required for basic website functionality, such as maintaining your login session and shopping cart.
                </p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lara-brown mb-2">Analytics Cookies</h4>
                <p className="text-gray-700 text-sm">
                  Help us understand how visitors use our website to improve performance and user experience.
                </p>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-lara-brown mb-2">Marketing Cookies</h4>
                <p className="text-gray-700 text-sm">
                  Used to deliver relevant advertisements and track the effectiveness of our marketing campaigns.
                </p>
              </div>
            </div>
            
            <p className="text-gray-700 text-sm">
              You can control cookies through your browser settings, but disabling certain cookies may affect 
              website functionality.
            </p>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="lara-brown text-white">
          <CardHeader>
            <CardTitle className="text-lara-gold">Contact Us About Privacy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Mail className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Email</h3>
                <Button
                  onClick={() => window.location.href = 'mailto:omolaraolokundun79@gmail.com?subject=Privacy Policy Inquiry'}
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
                <Shield className="w-8 h-8 text-lara-gold mx-auto mb-3" />
                <h3 className="font-semibold mb-2">Data Protection</h3>
                <p className="text-gray-300 text-sm">
                  We're committed to protecting your privacy and will respond to all inquiries within 48 hours.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer Note */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            This Privacy Policy was last updated on January 1, 2025. We may update this policy from time to time. 
            We will notify you of any significant changes by posting the new policy on our website.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

