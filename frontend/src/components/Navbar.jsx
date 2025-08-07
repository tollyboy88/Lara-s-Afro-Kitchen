import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Search, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout, isAuthenticated } = useAuth();
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const services = [
    { name: 'Smoky Party Jollof Rice', path: '/services?category=Rice Dishes' },
    { name: 'Fried Rice', path: '/services?category=Rice Dishes' },
    { name: 'Peppered Chicken', path: '/services?category=Meat & Chicken' },
    { name: 'Peppered Meat', path: '/services?category=Meat & Chicken' },
    { name: 'Peppered Fish', path: '/services?category=Fish' },
    { name: 'Zobo Drink', path: '/services?category=Drinks' },
    { name: 'Tiger Nut Drink', path: '/services?category=Beverages' },
    { name: 'Kunun Zaki', path: '/services?category=Beverages' },
  ];

  return (
    <nav className="lara-red text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="relative">
              <span className="logo-font text-4xl font-bold text-lara-gold">L</span>
              <div className="absolute -top-2 -right-1 w-6 h-6 border-2 border-lara-gold rounded-full border-b-transparent"></div>
              <div className="absolute -bottom-1 -right-2 flex space-x-1">
                <div className="w-2 h-4 bg-lara-gold rounded-full transform rotate-12"></div>
                <div className="w-2 h-4 bg-lara-gold rounded-full transform -rotate-12"></div>
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold">Lara's Afro Caribbean Kitchen</div>
              <div className="text-xs text-lara-gold">We Always Serve Delicious Food</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-lara-gold transition-colors">Home</Link>
            <Link to="/about" className="hover:text-lara-gold transition-colors">About Us</Link>
            
            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setShowServicesDropdown(true)}
              onMouseLeave={() => setShowServicesDropdown(false)}
            >
              <button className="flex items-center space-x-1 hover:text-lara-gold transition-colors">
                <span>Services</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {showServicesDropdown && (
                <div className="absolute top-full left-0 mt-2 w-64 lara-brown rounded-lg shadow-lg py-2 z-50">
                  {services.map((service, index) => (
                    <Link
                      key={index}
                      to={service.path}
                      className="block px-4 py-2 text-sm hover:lara-gold hover:text-lara-brown transition-colors"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <div className="border-t border-lara-gold mt-2 pt-2">
                    <div className="px-4 py-2 text-lara-gold font-semibold text-sm">Events</div>
                    <div className="px-4 py-1 text-xs text-gray-300">Weddings • Birthdays • Office Lunch</div>
                    <div className="px-4 py-1 text-xs text-gray-300">Graduation • Home Orders • Parties</div>
                  </div>
                </div>
              )}
            </div>

            <Link to="/contact" className="hover:text-lara-gold transition-colors">Contact Us</Link>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex items-center">
            <form onSubmit={handleSearch} className="flex">
              <Input
                type="text"
                placeholder="Search menu, FAQ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 bg-white text-black"
              />
              <Button type="submit" size="sm" className="ml-2 lara-gold text-lara-brown hover:bg-yellow-400">
                <Search className="w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            <Link to="/cart" className="relative hover:text-lara-gold transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {getCartItemsCount() > 0 && (
                <span className="cart-badge">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <Link to="/profile" className="hover:text-lara-gold transition-colors">
                  <User className="w-6 h-6" />
                </Link>
                <span className="text-sm">Hi, {user?.first_name}</span>
                <Button 
                  onClick={handleLogout}
                  variant="outline" 
                  size="sm"
                  className="text-white border-lara-gold hover:lara-gold hover:text-lara-brown"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="outline" size="sm" className="text-white border-lara-gold hover:lara-gold hover:text-lara-brown">
                    Sign In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button size="sm" className="lara-gold text-lara-brown hover:bg-yellow-400">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-lara-gold">
            <div className="flex flex-col space-y-4">
              {/* Mobile Search */}
              <form onSubmit={handleSearch} className="flex">
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-white text-black"
                />
                <Button type="submit" size="sm" className="ml-2 lara-gold text-lara-brown">
                  <Search className="w-4 h-4" />
                </Button>
              </form>

              <Link to="/" className="hover:text-lara-gold transition-colors" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link to="/about" className="hover:text-lara-gold transition-colors" onClick={() => setIsOpen(false)}>
                About Us
              </Link>
              <Link to="/services" className="hover:text-lara-gold transition-colors" onClick={() => setIsOpen(false)}>
                Services
              </Link>
              <Link to="/contact" className="hover:text-lara-gold transition-colors" onClick={() => setIsOpen(false)}>
                Contact Us
              </Link>
              
              {!isAuthenticated && (
                <div className="flex space-x-2 pt-4">
                  <Link to="/login" onClick={() => setIsOpen(false)}>
                    <Button variant="outline" size="sm" className="text-white border-lara-gold">
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)}>
                    <Button size="sm" className="lara-gold text-lara-brown">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

