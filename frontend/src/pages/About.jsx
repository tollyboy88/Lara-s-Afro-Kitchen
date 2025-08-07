import React from 'react';
import { Star, Users, Clock, Award, Heart, Globe } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: <Heart className="w-8 h-8 text-lara-red" />,
      title: "Authentic Recipes",
      description: "Traditional West African and Caribbean recipes passed down through generations, prepared with love and care."
    },
    {
      icon: <Users className="w-8 h-8 text-lara-red" />,
      title: "Community Focus",
      description: "We serve our community with pride, bringing people together through the universal language of food."
    },
    {
      icon: <Award className="w-8 h-8 text-lara-red" />,
      title: "Quality Ingredients",
      description: "Only the finest, freshest ingredients make it into our kitchen. We never compromise on quality."
    },
    {
      icon: <Globe className="w-8 h-8 text-lara-red" />,
      title: "Cultural Heritage",
      description: "Every dish tells a story of our rich cultural heritage, bringing authentic flavors to your table."
    }
  ];

  const stats = [
    { number: "5+", label: "Years of Experience" },
    { number: "1000+", label: "Happy Customers" },
    { number: "50+", label: "Events Catered" },
    { number: "15+", label: "Signature Dishes" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="lara-red text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Lara's Afro Caribbean Kitchen</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Bringing you authentic, flavour-packed dishes straight from the heart of West Africa and the Caribbean
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-lara-red mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Lara's Afro Caribbean Kitchen was born from a passion for sharing the rich culinary traditions 
                  of West Africa and the Caribbean with our community. Founded by Lara, who grew up surrounded 
                  by the aromatic spices and vibrant flavors of her grandmother's kitchen, our restaurant is 
                  a celebration of heritage, family, and authentic cuisine.
                </p>
                <p>
                  Every dish we serve carries with it the stories, traditions, and love that have been passed 
                  down through generations. From our signature Smoky Party Jollof Rice to our refreshing 
                  Zobo drinks, each recipe has been carefully preserved and perfected to bring you the most 
                  authentic taste experience possible.
                </p>
                <p>
                  Whether you're celebrating a wedding, hosting a birthday party, or simply craving a taste 
                  of home, we're here to serve you with the same warmth and hospitality that defines our culture. 
                  We believe that food is more than sustenance – it's a bridge that connects us all.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Lara's Kitchen" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 lara-gold p-6 rounded-lg shadow-lg">
                <div className="text-center">
                  <div className="text-3xl font-bold text-lara-brown">Est.</div>
                  <div className="text-lg font-semibold text-lara-brown">2019</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-lara-red mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do, from sourcing ingredients to serving our customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-lara-brown mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lara-brown text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Journey in Numbers</h2>
            <p className="text-lg text-gray-300">
              Every number tells a story of dedication, quality, and community
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-lara-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-lara-red mb-8">Our Mission</h2>
          <div className="text-lg text-gray-700 space-y-6">
            <p>
              At Lara's Afro Caribbean Kitchen, our mission is to preserve and share the rich culinary 
              heritage of West Africa and the Caribbean through authentic, high-quality dishes that 
              bring people together and create lasting memories.
            </p>
            <p>
              We are committed to using traditional cooking methods, sourcing the finest ingredients, 
              and providing exceptional service that reflects the warmth and hospitality of our culture. 
              Whether for intimate gatherings or grand celebrations, we strive to make every meal an 
              unforgettable experience.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-lara-red mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600">
              The passionate people behind every delicious dish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Lara - Founder & Head Chef" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-lara-brown mb-2">Lara Olokundun</h3>
                <p className="text-lara-red font-medium mb-3">Founder & Head Chef</p>
                <p className="text-gray-600 text-sm">
                  With over 15 years of culinary experience and a deep passion for authentic 
                  West African and Caribbean cuisine, Lara brings traditional flavors to life.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Kitchen Team" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-lara-brown mb-2">Kitchen Team</h3>
                <p className="text-lara-red font-medium mb-3">Culinary Specialists</p>
                <p className="text-gray-600 text-sm">
                  Our skilled kitchen team works tirelessly to ensure every dish meets our 
                  high standards of authenticity and quality.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
                    alt="Customer Service Team" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-lara-brown mb-2">Service Team</h3>
                <p className="text-lara-red font-medium mb-3">Customer Experience</p>
                <p className="text-gray-600 text-sm">
                  Our friendly service team ensures that every customer feels welcomed and 
                  receives the exceptional service they deserve.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lara-red text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Experience Authentic Flavors Today</h2>
          <p className="text-lg text-gray-200 mb-8">
            Join our family and discover why thousands of customers trust us for their special occasions and daily meals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                const message = encodeURIComponent("Hi! I'd like to place an order from Lara's Afro Caribbean Kitchen.");
                window.open(`https://wa.me/07460838982?text=${message}`, '_blank');
              }}
              className="bg-lara-gold text-lara-brown px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Order Now via WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

