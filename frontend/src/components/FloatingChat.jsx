import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import axios from 'axios';
import toast from 'react-hot-toast';

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm LaraBot 👋. I can help you with our food options, pricing, event packages, and ordering policies. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickReplies = [
    "🛒 View Menu & Prices",
    "📅 Book for an Event",
    "📦 Delivery Information",
    "🧾 Order Policies",
    "👩‍🍳 Talk to a Human"
  ];

  const handleSendMessage = async (message = inputMessage) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post('/api/chatbot/chat', { message });
      
      const botMessage = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: 'bot',
        timestamp: new Date(),
        source: response.data.source
      };

      setMessages(prev => [...prev, botMessage]);

      // If the response includes contact info, show WhatsApp links
      if (response.data.contact_info) {
        const contactMessage = {
          id: Date.now() + 2,
          text: "You can also reach us directly:",
          sender: 'bot',
          timestamp: new Date(),
          isContactInfo: true,
          contactInfo: response.data.contact_info
        };
        setMessages(prev => [...prev, contactMessage]);
      }

    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting right now. Please try again or contact us directly via WhatsApp.",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickReply = (reply) => {
    handleSendMessage(reply);
  };

  const openWhatsApp = (number) => {
    const message = encodeURIComponent("Hi! I'd like to know more about your services.");
    window.open(`https://wa.me/${number.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className="floating-chat">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full lara-red hover:bg-red-700 shadow-lg"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 w-80 h-96 z-50">
          <Card className="h-full flex flex-col shadow-2xl">
            <CardHeader className="lara-red text-white p-4">
              <CardTitle className="text-lg">Chat with LaraBot</CardTitle>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((message) => (
                  <div key={message.id}>
                    <div
                      className={`flex ${
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                          message.sender === 'user'
                            ? 'lara-gold text-lara-brown'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                    
                    {/* Contact Info */}
                    {message.isContactInfo && message.contactInfo && (
                      <div className="mt-2 space-y-2">
                        {message.contactInfo.whatsapp?.map((number, index) => (
                          <Button
                            key={index}
                            onClick={() => openWhatsApp(number)}
                            variant="outline"
                            size="sm"
                            className="w-full text-green-600 border-green-600 hover:bg-green-50"
                          >
                            WhatsApp: {number}
                          </Button>
                        ))}
                        {message.contactInfo.email && (
                          <Button
                            onClick={() => window.location.href = `mailto:${message.contactInfo.email}`}
                            variant="outline"
                            size="sm"
                            className="w-full text-blue-600 border-blue-600 hover:bg-blue-50"
                          >
                            Email: {message.contactInfo.email}
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 px-3 py-2 rounded-lg text-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Replies */}
              {messages.length === 1 && (
                <div className="p-4 border-t">
                  <div className="space-y-2">
                    {quickReplies.map((reply, index) => (
                      <Button
                        key={index}
                        onClick={() => handleQuickReply(reply)}
                        variant="outline"
                        size="sm"
                        className="w-full text-left justify-start text-xs"
                      >
                        {reply}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="p-4 border-t">
                <div className="flex space-x-2">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isLoading}
                  />
                  <Button
                    onClick={() => handleSendMessage()}
                    disabled={isLoading || !inputMessage.trim()}
                    size="sm"
                    className="lara-gold text-lara-brown hover:bg-yellow-400"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default FloatingChat;

