import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Crown, MapPin, Globe, Sparkles, Shield, Mail, Mountain, Plane, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const location = useLocation();

  // Helper function to check if a link is active
  const isActiveLink = (href: string) => {
    return location.pathname === href;
  };

  // Navigation links configuration
  const discoverLinks = [
    { name: 'Adventure Trips', href: '/adventure' },
    { name: 'Luxury Getaways', href: '/luxury' },
    { name: 'Group Travel', href: '/group-travel' },
    { name: 'Solo Journeys', href: '/solo' },
    { name: 'Featured Destinations', href: '/destinations' }
  ];

  const supportLinks = [
    { name: 'Help Center', href: '/help' },
    { name: 'Travel Guides', href: '/guides' },
    { name: 'Safety & Trust', href: '/safety' },
    { name: 'Community', href: '/community' },
    { name: 'Contact Us', href: '/contact' }
  ];

  const legalLinks = [
    { name: 'Privacy', href: '/privacy' },
    { name: 'Terms', href: '/terms' },
    { name: 'Cookies', href: '/cookies' },
    { name: 'Security', href: '/security' }
  ];

  return (
    <footer className="bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Shapes */}
        <motion.div
          className="absolute top-10 left-10 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-16 h-16 bg-pink-500/10 rounded-full blur-xl"
          animate={{
            y: [0, 15, 0],
            x: [0, -10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-12 h-12 bg-blue-500/10 rounded-full blur-lg"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="flex items-center space-x-3 mb-6 group">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                  <Plane size={28} className="text-white" />
                </div>
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-pink-400 rounded-full border-2 border-white shadow-lg"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              
              <div className="flex flex-col">
                <span className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent font-serif tracking-tight">
                  TravelPlanner
                </span>
                <span className="text-sm text-cyan-200 font-light tracking-widest uppercase mt-1">
                  Explore Beyond Boundaries
                </span>
              </div>
            </Link>
            
            <motion.p 
              className="text-cyan-100 mb-8 max-w-md text-lg leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Your journey begins here. Plan unforgettable adventures with friends, share magical moments, and discover the world together with our intuitive travel platform.
            </motion.p>
            
            <div className="flex space-x-4">
              {[
                {
                  icon: (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  ),
                  label: 'Twitter',
                  href: 'https://twitter.com'
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  ),
                  label: 'GitHub',
                  href: 'https://github.com'
                },
                {
                  icon: <Mail size={24} />,
                  label: 'Email',
                  href: 'mailto:contact@travelplanner.com'
                },
                {
                  icon: <Heart size={24} />,
                  label: 'Instagram',
                  href: 'https://instagram.com'
                }
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl flex items-center justify-center text-cyan-300 hover:bg-cyan-500 hover:text-white hover:border-cyan-400 hover:scale-110 transition-all duration-300 shadow-lg"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.4 }}
                >
                  {social.icon}
                  <span className="sr-only">{social.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white mb-6 font-serif flex items-center gap-3">
              <Sparkles size={24} className="text-cyan-400" />
              Discover
            </h3>
            <ul className="space-y-4">
              {discoverLinks.map((link, index) => {
                const isActive = isActiveLink(link.href);
                return (
                  <motion.li key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    <Link 
                      to={link.href} 
                      className={`font-medium transition-all duration-300 flex items-center gap-3 py-2 group ${
                        isActive 
                          ? 'text-white scale-105' 
                          : 'text-cyan-100 hover:text-white'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isActive 
                          ? 'bg-white scale-150' 
                          : 'bg-cyan-400 group-hover:scale-150'
                      }`} />
                      <span className={`transition-transform duration-300 ${
                        isActive 
                          ? 'translate-x-2 font-semibold' 
                          : 'group-hover:translate-x-2'
                      }`}>
                        {link.name}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-xl font-bold text-white mb-6 font-serif flex items-center gap-3">
              <Shield size={24} className="text-blue-400" />
              Support
            </h3>
            <ul className="space-y-4">
              {supportLinks.map((link, index) => {
                const isActive = isActiveLink(link.href);
                return (
                  <motion.li key={link.name}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 + 0.6 }}
                  >
                    <Link 
                      to={link.href} 
                      className={`font-medium transition-all duration-300 flex items-center gap-3 py-2 group ${
                        isActive 
                          ? 'text-white scale-105' 
                          : 'text-cyan-100 hover:text-white'
                      }`}
                    >
                      <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isActive 
                          ? 'bg-white scale-150' 
                          : 'bg-blue-400 group-hover:scale-150'
                      }`} />
                      <span className={`transition-transform duration-300 ${
                        isActive 
                          ? 'translate-x-2 font-semibold' 
                          : 'group-hover:translate-x-2'
                      }`}>
                        {link.name}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="border-t border-cyan-500/30 pt-8 flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          {/* Copyright */}
          <div className="text-center lg:text-left">
            <p className="text-cyan-200 font-medium">
              © 2024 <span className="font-bold text-white">TravelPlanner</span>. Made with ❤ for travelers
            </p>
            <p className="text-cyan-300/80 text-sm mt-2">
              Your adventure starts here. Dream it. Plan it. Live it.
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex flex-wrap justify-center lg:justify-end gap-6">
            {legalLinks.map((link, index) => {
              const isActive = isActiveLink(link.href);
              return (
                <motion.div key={link.name}>
                  <Link
                    to={link.href}
                    className={`font-medium transition-all duration-300 hover:scale-105 ${
                      isActive 
                        ? 'text-white font-semibold scale-105' 
                        : 'text-cyan-200 hover:text-white'
                    }`}
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.8 }}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Signature */}
        <motion.div 
          className="text-center mt-8 pt-6 border-t border-cyan-500/20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <p className="text-cyan-400/60 text-xs font-light tracking-widest uppercase">
            ✈ Explore the extraordinary. Create memories that last forever. 🌍
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;