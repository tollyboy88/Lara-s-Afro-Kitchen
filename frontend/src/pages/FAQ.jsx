import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageCircle, Phone, Mail } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';

const FAQ = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState(new Set([0])); // First item open by default

  const faqData = [
    {
      category: "Orders & Menu",
      questions: [
        {
          question: "What foods do you serve?",
          answer: "We serve authentic West African and Caribbean dishes including Smoky Party Jollof Rice, Fried Rice, Peppered Chicken, Peppered Meat, Peppered Fish, Zobo Drink, Tiger Nut Drink, and Kunun Zaki. All our dishes are prepared using traditional recipes and the finest ingredients."
        },
        {
          question: "How can I place an order?",
          answer: "You can place orders through our website by adding items to your cart and checking out, or contact us directly via WhatsApp at 07460 838 982 or 07411 998 057. WhatsApp orders receive the fastest confirmation."
        },
        {
          question: "Do you offer delivery?",
          answer: "Yes, we offer free delivery on all orders within our service area (London & surrounding areas). Estimated delivery time is 45-60 minutes. All orders require WhatsApp confirmation."
        },
        {
          question: "What are your operating hours?",
          answer: "We operate Monday-Friday: 9:00 AM - 8:00 PM, and Saturday-Sunday: 10:00 AM - 6:00 PM. Orders can be placed online 24/7, but will be processed during operating hours."
        }
      ]
    },
    {
      category: "Event Catering",
      questions: [
        {
          question: "Do you cater for events?",
          answer: "Yes! We cater for all events - big or small including weddings, birthdays, office lunch, graduation, home orders, and parties. Contact us via WhatsApp for custom catering packages and special event pricing."
        },
        {
          question: "How far in advance should I book catering?",
          answer: "For best availability, we recommend booking at least 48-72 hours in advance for small events (under 20 people) and 1-2 weeks for larger events. However, we'll do our best to accommodate last-minute requests."
        },
        {
          question: "Do you provide serving equipment for events?",
          answer: "Yes, we can provide serving dishes, utensils, and warming trays for larger catering orders. This service is included in our premium catering packages. Contact us to discuss your specific needs."
        }
      ]
    },
    {
      category: "Payment & Pricing",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit and debit cards, Google Pay, Apple Pay, and other digital payment methods through our secure Stripe payment system. All payments are processed securely online."
        },
        {
          question: "Are there any delivery charges?",
          answer: "No, we offer free delivery on all orders within our service area. There are no hidden fees or minimum order requirements for free delivery."
        },
        {
          question: "Do you offer discounts?",
          answer: "Yes! Subscribe to our VIP membership for £9.99/month and get 10% off all orders, plus other exclusive benefits like priority support and early access to new menu items."
        }
      ]
    },
    {
      category: "Account & Subscription",
      questions: [
        {
          question: "Do I need an account to order?",
          answer: "Yes, you need to create an account to place orders through our website. This helps us track your orders, preferences, and provide better customer service. Registration is quick and free."
        },
        {
          question: "What are the benefits of VIP subscription?",
          answer: "VIP subscribers get 10% discount on all orders, priority customer support, early access to new menu items, special event catering discounts, monthly exclusive recipes, and VIP treatment."
        },
        {
          question: "Can I cancel my subscription anytime?",
          answer: "Yes, you can cancel your VIP subscription at any time from your profile page. There are no cancellation fees or long-term commitments."
        }
      ]
    },
    {
      category: "Food & Ingredients",
      questions: [
        {
          question: "Are your dishes authentic?",
          answer: "Absolutely! All our recipes are traditional West African and Caribbean dishes passed down through generations. We use authentic spices and cooking methods to ensure the most genuine taste experience."
        },
        {
          question: "Do you accommodate dietary restrictions?",
          answer: "We can accommodate many dietary restrictions including vegetarian options. Please mention any allergies or dietary requirements when placing your order, and we'll do our best to accommodate your needs."
        },
        {
          question: "Are your ingredients fresh?",
          answer: "Yes, we use only the finest, freshest ingredients. All our dishes are prepared to order using premium ingredients sourced from trusted suppliers."
        }
      ]
    }
  ];

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFAQ = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(
      item =>
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  const openWhatsApp = (number) => {
    const message = encodeURIComponent("Hi! I have a question that wasn't answered in your FAQ.");
    window.open(`https://wa.me/${number.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Find quick answers to common questions about our authentic West African and Caribbean cuisine
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search FAQ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-3 text-lg"
            />
          </div>
        </div>

        {/* FAQ Content */}
        {filteredFAQ.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🤔</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No results found</h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search terms or browse all questions below.
            </p>
            <Button 
              onClick={() => setSearchQuery('')}
              className="lara-red hover:bg-red-800 text-white"
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredFAQ.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-lara-red mb-6">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((item, questionIndex) => {
                    const globalIndex = categoryIndex * 100 + questionIndex; // Unique index
                    const isOpen = openItems.has(globalIndex);
                    
                    return (
                      <Card key={questionIndex} className="overflow-hidden">
                        <CardContent className="p-0">
                          <button
                            onClick={() => toggleItem(globalIndex)}
                            className="w-full px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex justify-between items-center">
                              <h3 className="text-lg font-semibold text-gray-900 pr-4">
                                {item.question}
                              </h3>
                              {isOpen ? (
                                <ChevronUp className="w-5 h-5 text-lara-red flex-shrink-0" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-lara-red flex-shrink-0" />
                              )}
                            </div>
                          </button>
                          
                          {isOpen && (
                            <div className="px-6 pb-4">
                              <div className="border-t pt-4">
                                <p className="text-gray-700 leading-relaxed">
                                  {item.answer}
                                </p>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Contact Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-lara-red mb-6">Still Have Questions?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our friendly team is here to help! 
            Contact us through any of the methods below and we'll get back to you as soon as possible.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lara-brown mb-2">WhatsApp</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Get instant responses via WhatsApp
                </p>
                <div className="space-y-2">
                  <Button
                    onClick={() => openWhatsApp('07460838982')}
                    variant="outline"
                    size="sm"
                    className="w-full text-green-600 border-green-600 hover:bg-green-50"
                  >
                    07460 838 982
                  </Button>
                  <Button
                    onClick={() => openWhatsApp('07411998057')}
                    variant="outline"
                    size="sm"
                    className="w-full text-green-600 border-green-600 hover:bg-green-50"
                  >
                    07411 998 057
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <Mail className="w-12 h-12 text-lara-red mx-auto mb-4" />
                <h3 className="font-semibold text-lara-brown mb-2">Email</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Send us a detailed message
                </p>
                <Button
                  onClick={() => window.location.href = 'mailto:omolaraolokundun79@gmail.com'}
                  variant="outline"
                  size="sm"
                  className="w-full text-lara-red border-lara-red hover:lara-red hover:text-white"
                >
                  omolaraolokundun79@gmail.com
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <MessageCircle className="w-12 h-12 text-lara-red mx-auto mb-4" />
                <h3 className="font-semibold text-lara-brown mb-2">Live Chat</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Chat with LaraBot for instant help
                </p>
                <Button
                  onClick={() => {
                    // This would trigger the floating chat
                    const chatButton = document.querySelector('.floating-chat button');
                    if (chatButton) chatButton.click();
                  }}
                  variant="outline"
                  size="sm"
                  className="w-full text-lara-red border-lara-red hover:lara-red hover:text-white"
                >
                  Start Chat
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12 p-6 lara-brown text-white rounded-lg">
          <h3 className="text-xl font-semibold mb-4 text-center">Other Helpful Resources</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <a href="/refund-policy" className="text-lara-gold hover:text-white transition-colors">
              Refund Policy
            </a>
            <a href="/tracking" className="text-lara-gold hover:text-white transition-colors">
              Track Your Order
            </a>
            <a href="/privacy-policy" className="text-lara-gold hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="text-lara-gold hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

