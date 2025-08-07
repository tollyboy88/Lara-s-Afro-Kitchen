import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setLoading(false);
    }, 1000);
  };

  const openWhatsApp = (number) => {
    const message = encodeURIComponent("Hi! I'd like to know more about your services.");
    window.open(`https://wa.me/${number.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-lara-red" />,
      title: "Email Us",
      details: "omolaraolokundun79@gmail.com",
      action: () => window.location.href = 'mailto:omolaraolokundun79@gmail.com'
    },
    {
      icon: <Phone className="w-6 h-6 text-lara-red" />,
      title: "Call or WhatsApp",
      details: ["07460 838 982", "07411 998 057"],
      action: () => openWhatsApp('07460838982')
    },
    {
      icon: <MapPin className="w-6 h-6 text-lara-red" />,
      title: "Service Area",
      details: "London & Surrounding Areas",
      action: null
    },
    {
      icon: <Clock className="w-6 h-6 text-lara-red" />,
      title: "Operating Hours",
      details: ["Mon-Fri: 9:00 AM - 8:00 PM", "Sat-Sun: 10:00 AM - 6:00 PM"],
      action: null
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Get in touch with us for orders, catering services, or any questions about our authentic cuisine
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-lara-brown mb-3">{info.title}</h3>
                  {Array.isArray(info.details) ? (
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600 text-sm">{info.details}</p>
                  )}
                  {info.action && (
                    <Button
                      onClick={info.action}
                      variant="outline"
                      size="sm"
                      className="mt-3 text-lara-red border-lara-red hover:lara-red hover:text-white"
                    >
                      {info.title.includes('WhatsApp') ? 'WhatsApp' : 'Contact'}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="w-5 h-5 mr-2 text-lara-red" />
                  Send us a Message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your inquiry..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-lara-red focus:border-transparent"
                      rows="5"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full lara-red hover:bg-red-800 text-white"
                  >
                    {loading ? 'Sending...' : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Contact & FAQ */}
            <div className="space-y-6">
              {/* WhatsApp Contact */}
              <Card className="lara-gold text-lara-brown">
                <CardHeader>
                  <CardTitle>WhatsApp Orders Only</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    For the fastest service and immediate order confirmation, contact us via WhatsApp:
                  </p>
                  <div className="space-y-3">
                    <Button
                      onClick={() => openWhatsApp('07460838982')}
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                    >
                      WhatsApp: 07460 838 982
                    </Button>
                    <Button
                      onClick={() => openWhatsApp('07411998057')}
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                    >
                      WhatsApp: 07411 998 057
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Event Catering */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lara-red">Event Catering Services</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Planning a special event? We cater for all occasions:
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Weddings & Receptions</li>
                    <li>• Birthday Parties</li>
                    <li>• Corporate Events & Office Lunch</li>
                    <li>• Graduation Celebrations</li>
                    <li>• Private Home Orders</li>
                    <li>• Any Special Occasion</li>
                  </ul>
                  <p className="text-sm text-lara-red font-medium mt-4">
                    Contact us for custom catering packages and special event pricing!
                  </p>
                </CardContent>
              </Card>

              {/* FAQ Quick Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lara-red">Quick Help</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Need quick answers? Check out these helpful links:
                  </p>
                  <div className="space-y-2">
                    <a href="/faq" className="block text-sm text-lara-red hover:underline">
                      • Frequently Asked Questions
                    </a>
                    <a href="/refund-policy" className="block text-sm text-lara-red hover:underline">
                      • Refund & Cancellation Policy
                    </a>
                    <a href="/tracking" className="block text-sm text-lara-red hover:underline">
                      • Track Your Order
                    </a>
                    <a href="/privacy-policy" className="block text-sm text-lara-red hover:underline">
                      • Privacy Policy
                    </a>
                    <a href="/terms-of-service" className="block text-sm text-lara-red hover:underline">
                      • Terms of Service
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Delivery */}
      <section className="py-16 lara-brown text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Delivery & Service Areas</h2>
            <p className="text-lg text-gray-300">
              We proudly serve authentic West African and Caribbean cuisine across London and surrounding areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <MapPin className="w-12 h-12 text-lara-gold mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Primary Service Area</h3>
              <p className="text-gray-300">London & Greater London Area</p>
            </div>
            <div>
              <Clock className="w-12 h-12 text-lara-gold mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Delivery Time</h3>
              <p className="text-gray-300">45-60 minutes average</p>
            </div>
            <div>
              <Phone className="w-12 h-12 text-lara-gold mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Order Confirmation</h3>
              <p className="text-gray-300">WhatsApp confirmation required</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lara-gold font-semibold text-lg">
              Free delivery on all orders • WhatsApp orders only
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

