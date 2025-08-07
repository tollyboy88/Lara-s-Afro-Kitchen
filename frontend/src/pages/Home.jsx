import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Clock, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import axios from 'axios';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        setFeaturedProducts(response.data.products.slice(0, 6));
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'd like to place an order from Lara's Afro Caribbean Kitchen.");
    window.open(`https://wa.me/07460838982?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-bg min-h-screen flex items-center justify-center text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            We Always Serve
            <span className="block text-lara-gold">Delicious Food</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Taste & See That We Are the Best
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={openWhatsApp}
              size="lg" 
              className="lara-gold text-lara-brown hover:bg-yellow-400 text-lg px-8 py-4"
            >
              Order Now via WhatsApp
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Link to="/services">
              <Button 
                variant="outline" 
                size="lg"
                className="text-white border-white hover:bg-white hover:text-lara-red text-lg px-8 py-4"
              >
                View Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-lara-red mb-6">About Lara's Afro Caribbean Kitchen</h2>
              <p className="text-lg text-gray-700 mb-6">
                Lara's Afro Caribbean Kitchen brings you authentic, flavour-packed dishes straight from the heart of West Africa and the Caribbean. Whether for weddings, birthdays, or lunch at the office – we deliver unforgettable taste and quality.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <Users className="w-12 h-12 text-lara-gold mx-auto mb-2" />
                  <h3 className="font-semibold text-lara-brown">All Events</h3>
                  <p className="text-sm text-gray-600">Big or Small</p>
                </div>
                <div className="text-center">
                  <Clock className="w-12 h-12 text-lara-gold mx-auto mb-2" />
                  <h3 className="font-semibold text-lara-brown">Fresh Daily</h3>
                  <p className="text-sm text-gray-600">Made to Order</p>
                </div>
                <div className="text-center">
                  <Star className="w-12 h-12 text-lara-gold mx-auto mb-2" />
                  <h3 className="font-semibold text-lara-brown">Authentic</h3>
                  <p className="text-sm text-gray-600">Traditional Recipes</p>
                </div>
                <div className="text-center">
                  <Award className="w-12 h-12 text-lara-gold mx-auto mb-2" />
                  <h3 className="font-semibold text-lara-brown">Quality</h3>
                  <p className="text-sm text-gray-600">Premium Ingredients</p>
                </div>
              </div>
              <Link to="/about">
                <Button className="lara-red hover:bg-red-800 text-white">
                  Learn More About Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="/images/about-image.jpg" 
                  alt="Lara's Kitchen" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                  }}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 lara-gold p-6 rounded-lg shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-lara-brown">5+</div>
                  <div className="text-sm text-lara-brown">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-lara-red mb-4">Our Signature Dishes</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Discover our most popular authentic West African and Caribbean dishes, 
              crafted with love and traditional recipes passed down through generations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={product.image_url || `https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80`}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
                    }}
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-lara-brown mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-lara-red">£{product.price}</span>
                    <Button size="sm" className="lara-gold text-lara-brown hover:bg-yellow-400">
                      Add to Cart
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button size="lg" className="lara-red hover:bg-red-800 text-white">
                View Full Menu
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-20 lara-red text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">We Cater for All Events</h2>
            <p className="text-xl text-gray-200">Big or Small - We've Got You Covered!</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { name: 'Weddings', icon: '💒' },
              { name: 'Birthdays', icon: '🎂' },
              { name: 'Office Lunch', icon: '🏢' },
              { name: 'Graduation', icon: '🎓' },
              { name: 'Home Orders', icon: '🏠' },
              { name: 'Parties', icon: '🎉' }
            ].map((event, index) => (
              <div key={index} className="text-center">
                <div className="text-6xl mb-4">{event.icon}</div>
                <h3 className="text-lg font-semibold text-lara-gold">{event.name}</h3>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/contact">
              <Button 
                size="lg" 
                variant="outline"
                className="text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
              >
                Book Your Event
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-lara-red mb-6">Ready to Experience Authentic Flavors?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of satisfied customers who trust us for their special occasions and daily meals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={openWhatsApp}
              size="lg" 
              className="lara-gold text-lara-brown hover:bg-yellow-400"
            >
              Order Now via WhatsApp
            </Button>
            <Link to="/subscription">
              <Button 
                variant="outline" 
                size="lg"
                className="text-lara-red border-lara-red hover:lara-red hover:text-white"
              >
                Subscribe for Discounts
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

