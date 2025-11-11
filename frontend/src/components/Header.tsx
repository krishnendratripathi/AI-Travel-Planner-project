import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Crown, 
  Sparkles, 
  MapPin, 
  LogOut, 
  User, 
  Settings, 
  Globe, 
  ChevronDown, 
  Shield, 
  HelpCircle,
  Menu,
  X
} from 'lucide-react';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showDiscoverMenu, setShowDiscoverMenu] = useState(false);
  const [showSupportMenu, setShowSupportMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Close mobile menu on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Navigation links configuration
  const navigationLinks = {
    main: [
      { name: 'Home', path: '/', icon: Sparkles },
      { name: 'My Trips', path: '/trips', icon: MapPin },
      { name: 'Create Trip', path: '/trips/new', icon: Crown }
    ],
    discover: [
      { name: 'Adventure Trips', path: '/adventure' },
      { name: 'Luxury Getaways', path: '/luxury' },
      { name: 'Group Travel', path: '/group-travel' },
      { name: 'Solo Journeys', path: '/solo' },
      { name: 'Featured Destinations', path: '/destinations' }
    ],
    support: [
      { name: 'Help Center', path: '/help' },
      { name: 'Travel Guides', path: '/guides' },
      { name: 'Safety & Trust', path: '/safety' },
      { name: 'Community', path: '/community' },
      { name: 'Contact Us', path: '/contact' }
    ]
  };

  const isActiveLink = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-yellow-500 shadow-2xl border-b border-yellow-300' 
          : 'bg-yellow-500 shadow-lg border-b border-yellow-300'
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center py-3 lg:py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2 lg:space-x-4">
            <Link to="/" className="flex items-center space-x-2 lg:space-x-3 group">
              <div className="relative">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-purple-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-xl lg:shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:bg-purple-700">
                  <Crown size={20} className="lg:w-6 lg:h-6 text-white" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-xl lg:text-2xl font-bold text-purple-900 font-serif tracking-tight">
                  TravelPlanner
                </span>
                <span className="text-xs text-purple-800 font-light tracking-widest uppercase hidden sm:block">
                  Luxury Experiences
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {/* Main Links */}
            {navigationLinks.main.map((item) => {
              const isActive = isActiveLink(item.path);
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative group px-4 xl:px-6 py-2 xl:py-3 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-purple-600 shadow-lg' 
                      : 'hover:bg-purple-600 hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <item.icon 
                      size={18} 
                      className={`transition-colors duration-300 ${
                        isActive ? 'text-white' : 'text-purple-900 group-hover:text-white'
                      }`} 
                    />
                    <span className={`font-semibold tracking-wide transition-colors duration-300 text-sm xl:text-base ${
                      isActive ? 'text-white' : 'text-purple-900 group-hover:text-white'
                    }`}>
                      {item.name}
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* Discover Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setShowDiscoverMenu(true)}
                onMouseLeave={() => setShowDiscoverMenu(false)}
                className={`flex items-center space-x-2 px-4 xl:px-6 py-2 xl:py-3 rounded-xl transition-all duration-300 ${
                  showDiscoverMenu || navigationLinks.discover.some(link => isActiveLink(link.path))
                    ? 'bg-purple-600 shadow-lg'
                    : 'hover:bg-purple-600 hover:shadow-lg'
                }`}
              >
                <Globe 
                  size={18} 
                  className={`transition-colors duration-300 ${
                    showDiscoverMenu || navigationLinks.discover.some(link => isActiveLink(link.path))
                      ? 'text-white'
                      : 'text-purple-900 group-hover:text-white'
                  }`} 
                />
                <span className={`font-semibold tracking-wide transition-colors duration-300 text-sm xl:text-base ${
                  showDiscoverMenu || navigationLinks.discover.some(link => isActiveLink(link.path))
                    ? 'text-white'
                    : 'text-purple-900 group-hover:text-white'
                }`}>
                  Discover
                </span>
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-300 ${
                    showDiscoverMenu ? 'rotate-180 text-white' : 'text-purple-900 group-hover:text-white'
                  }`} 
                />
              </button>

              <AnimatePresence>
                {showDiscoverMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseEnter={() => setShowDiscoverMenu(true)}
                    onMouseLeave={() => setShowDiscoverMenu(false)}
                    className="absolute left-0 top-full mt-2 w-56 xl:w-64 bg-white rounded-2xl shadow-2xl border border-purple-200 overflow-hidden"
                  >
                    <div className="p-3 xl:p-4 border-b border-purple-100 bg-purple-600">
                      <div className="flex items-center space-x-2">
                        <Globe size={18} className="xl:w-5 xl:h-5 text-white" />
                        <span className="text-white font-bold text-base xl:text-lg">Discover</span>
                      </div>
                    </div>
                    
                    <div className="p-2">
                      {navigationLinks.discover.map((link) => {
                        const isActive = isActiveLink(link.path);
                        return (
                          <Link
                            key={link.name}
                            to={link.path}
                            className={`flex items-center space-x-3 p-2 xl:p-3 rounded-xl transition-all duration-200 ${
                              isActive 
                                ? 'bg-purple-100 text-purple-900 font-semibold' 
                                : 'text-purple-800 hover:bg-purple-50 hover:text-purple-900'
                            }`}
                          >
                            <div className={`w-2 h-2 rounded-full ${
                              isActive ? 'bg-purple-600' : 'bg-purple-300'
                            }`} />
                            <span className="text-sm xl:text-base">{link.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Support Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setShowSupportMenu(true)}
                onMouseLeave={() => setShowSupportMenu(false)}
                className={`flex items-center space-x-2 px-4 xl:px-6 py-2 xl:py-3 rounded-xl transition-all duration-300 ${
                  showSupportMenu || navigationLinks.support.some(link => isActiveLink(link.path))
                    ? 'bg-purple-600 shadow-lg'
                    : 'hover:bg-purple-600 hover:shadow-lg'
                }`}
              >
                <Shield 
                  size={18} 
                  className={`transition-colors duration-300 ${
                    showSupportMenu || navigationLinks.support.some(link => isActiveLink(link.path))
                      ? 'text-white'
                      : 'text-purple-900 group-hover:text-white'
                  }`} 
                />
                <span className={`font-semibold tracking-wide transition-colors duration-300 text-sm xl:text-base ${
                  showSupportMenu || navigationLinks.support.some(link => isActiveLink(link.path))
                    ? 'text-white'
                    : 'text-purple-900 group-hover:text-white'
                }`}>
                  Support
                </span>
                <ChevronDown 
                  size={16} 
                  className={`transition-transform duration-300 ${
                    showSupportMenu ? 'rotate-180 text-white' : 'text-purple-900 group-hover:text-white'
                  }`} 
                />
              </button>

              <AnimatePresence>
                {showSupportMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onMouseEnter={() => setShowSupportMenu(true)}
                    onMouseLeave={() => setShowSupportMenu(false)}
                    className="absolute left-0 top-full mt-2 w-56 xl:w-64 bg-white rounded-2xl shadow-2xl border border-purple-200 overflow-hidden"
                  >
                    <div className="p-3 xl:p-4 border-b border-purple-100 bg-purple-600">
                      <div className="flex items-center space-x-2">
                        <Shield size={18} className="xl:w-5 xl:h-5 text-white" />
                        <span className="text-white font-bold text-base xl:text-lg">Support</span>
                      </div>
                    </div>
                    
                    <div className="p-2">
                      {navigationLinks.support.map((link) => {
                        const isActive = isActiveLink(link.path);
                        return (
                          <Link
                            key={link.name}
                            to={link.path}
                            className={`flex items-center space-x-3 p-2 xl:p-3 rounded-xl transition-all duration-200 ${
                              isActive 
                                ? 'bg-purple-100 text-purple-900 font-semibold' 
                                : 'text-purple-800 hover:bg-purple-50 hover:text-purple-900'
                            }`}
                          >
                            <div className={`w-2 h-2 rounded-full ${
                              isActive ? 'bg-purple-600' : 'bg-purple-300'
                            }`} />
                            <span className="text-sm xl:text-base">{link.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            {user ? (
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="p-2 text-purple-900 hover:bg-purple-600 hover:text-white rounded-lg transition-colors duration-300 border border-purple-600"
              >
                <User size={20} />
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  className="p-2 text-purple-900 hover:bg-purple-600 hover:text-white rounded-lg transition-colors duration-300 border border-purple-600"
                >
                  <User size={20} />
                </Link>
                <Link
                  to="/signup"
                  className="p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300 border border-purple-700"
                >
                  <Crown size={20} />
                </Link>
              </>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-purple-900 hover:bg-purple-600 hover:text-white rounded-lg transition-colors duration-300 border border-purple-600"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden lg:flex items-center space-x-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 xl:space-x-3 p-2 rounded-2xl hover:bg-purple-600 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-center space-x-2 xl:space-x-3">
                    <div className="w-8 h-8 xl:w-10 xl:h-10 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-purple-700">
                      <User size={16} className="xl:w-5 xl:h-5 text-white" />
                    </div>
                    <div className="text-left hidden xl:block">
                      <div className="text-purple-900 text-sm font-medium group-hover:text-white transition-colors duration-300">
                        Welcome back,
                      </div>
                      <div className="text-purple-900 font-bold text-sm max-w-32 truncate group-hover:text-white transition-colors duration-300">
                        {user.name}
                      </div>
                    </div>
                  </div>
                </button>

                {/* User Dropdown Menu */}
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-56 xl:w-64 bg-white rounded-2xl shadow-2xl border border-purple-200 overflow-hidden z-50"
                    >
                      <div className="p-3 xl:p-4 border-b border-purple-100 bg-purple-600">
                        <div className="text-white font-bold text-base xl:text-lg">{user.name}</div>
                        <div className="text-purple-100 text-sm">{user.email}</div>
                      </div>
                      
                      <div className="p-2">
                        {[
                          { icon: User, label: 'Profile', action: () => {} },
                          { icon: Settings, label: 'Settings', action: () => {} },
                          { icon: Crown, label: 'Premium', action: () => {} }
                        ].map((item) => (
                          <button
                            key={item.label}
                            className="w-full flex items-center space-x-3 p-2 xl:p-3 rounded-xl text-purple-800 hover:bg-purple-100 hover:text-purple-900 transition-all duration-200 text-left"
                            onClick={item.action}
                          >
                            <item.icon size={16} className="xl:w-4 xl:h-4 text-purple-600" />
                            <span className="font-semibold text-sm xl:text-base">{item.label}</span>
                          </button>
                        ))}
                      </div>
                      
                      <div className="p-2 border-t border-purple-100">
                        <button
                          onClick={logout}
                          className="w-full flex items-center space-x-3 p-2 xl:p-3 rounded-xl text-red-600 hover:bg-red-50 font-semibold transition-all duration-200 text-sm xl:text-base"
                        >
                          <LogOut size={16} className="xl:w-4 xl:h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 xl:px-6 py-2 xl:py-2.5 rounded-xl text-purple-900 font-bold transition-all duration-300 hover:bg-purple-600 hover:text-white hover:shadow-lg border-2 border-purple-600 text-sm xl:text-base"
                >
                  Sign In
                </Link>
                
                <Link
                  to="/signup"
                  className="bg-purple-600 text-white px-4 xl:px-6 py-2 xl:py-2.5 rounded-xl font-bold hover:bg-purple-700 hover:scale-105 transition-all duration-300 shadow-lg border-2 border-purple-700 text-sm xl:text-base"
                >
                  <div className="flex items-center space-x-2">
                    <Crown size={16} className="xl:w-4 xl:h-4" />
                    <span>Get Started</span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
<AnimatePresence>
  {isMobileMenuOpen && (
    <motion.nav
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="lg:hidden border-t border-purple-200 bg-gradient-to-b from-white to-purple-50 shadow-2xl overflow-hidden"
    >
      <div className="px-4 py-3 space-y-2">
        {/* Main Links */}
        {navigationLinks.main.map((item) => {
          const isActive = isActiveLink(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 p-3 rounded-2xl font-semibold transition-all duration-300 border-2 ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white border-purple-700 shadow-lg transform scale-[1.02]'
                  : 'text-purple-800 border-purple-200 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-700 hover:text-white hover:border-purple-600 hover:shadow-lg'
              }`}
            >
              <item.icon size={20} />
              <span className="text-base font-medium">{item.name}</span>
            </Link>
          );
        })}

        {/* Discover Dropdown */}
        <div className="pt-2">
          <button
            onClick={() => setShowDiscoverMenu(!showDiscoverMenu)}
            className={`flex items-center justify-between w-full p-4 rounded-2xl font-bold transition-all duration-300 border-2 backdrop-blur-sm ${
              showDiscoverMenu || navigationLinks.discover.some(link => isActiveLink(link.path))
                ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white border-purple-700 shadow-lg'
                : 'bg-white/80 text-purple-800 border-purple-200 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-700 hover:text-white hover:border-purple-600 hover:shadow-lg'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-xl">
                <Globe size={20} className="text-purple-600" />
              </div>
              <span className="text-base">Discover</span>
            </div>
            <ChevronDown 
              size={20} 
              className={`transition-transform duration-300 ${
                showDiscoverMenu ? 'rotate-180 text-white' : 'text-purple-600'
              }`} 
            />
          </button>

          <AnimatePresence>
            {showDiscoverMenu && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-2 ml-2 rounded-2xl bg-white/90 backdrop-blur-sm border border-purple-100 shadow-xl overflow-hidden"
              >
                <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600">
                  <div className="flex items-center space-x-2">
                    <Sparkles size={18} className="text-white" />
                    <span className="text-white font-bold text-sm tracking-wide">EXPLORE THE WORLD</span>
                  </div>
                </div>
                
                <div className="p-2 space-y-1">
                  {navigationLinks.discover.map((link) => {
                    const isActive = isActiveLink(link.path);
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group ${
                          isActive 
                            ? 'bg-purple-100 text-purple-900 font-semibold shadow-md' 
                            : 'text-purple-700 hover:bg-purple-50 hover:text-purple-900'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-purple-600 scale-125' : 'bg-purple-300 group-hover:bg-purple-400'
                        }`} />
                        <span className="text-sm font-medium">{link.name}</span>
                        {isActive && (
                          <div className="ml-auto w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Support Dropdown */}
        <div className="pt-2">
          <button
            onClick={() => setShowSupportMenu(!showSupportMenu)}
            className={`flex items-center justify-between w-full p-4 rounded-2xl font-bold transition-all duration-300 border-2 backdrop-blur-sm ${
              showSupportMenu || navigationLinks.support.some(link => isActiveLink(link.path))
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white border-blue-700 shadow-lg'
                : 'bg-white/80 text-purple-800 border-purple-200 hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-700 hover:text-white hover:border-blue-600 hover:shadow-lg'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-xl">
                <Shield size={20} className="text-blue-600" />
              </div>
              <span className="text-base">Support</span>
            </div>
            <ChevronDown 
              size={20} 
              className={`transition-transform duration-300 ${
                showSupportMenu ? 'rotate-180 text-white' : 'text-blue-600'
              }`} 
            />
          </button>

          <AnimatePresence>
            {showSupportMenu && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-2 ml-2 rounded-2xl bg-white/90 backdrop-blur-sm border border-blue-100 shadow-xl overflow-hidden"
              >
                <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600">
                  <div className="flex items-center space-x-2">
                    <HelpCircle size={18} className="text-white" />
                    <span className="text-white font-bold text-sm tracking-wide">HELP & SUPPORT</span>
                  </div>
                </div>
                
                <div className="p-2 space-y-1">
                  {navigationLinks.support.map((link) => {
                    const isActive = isActiveLink(link.path);
                    return (
                      <Link
                        key={link.name}
                        to={link.path}
                        className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 group ${
                          isActive 
                            ? 'bg-blue-100 text-blue-900 font-semibold shadow-md' 
                            : 'text-blue-700 hover:bg-blue-50 hover:text-blue-900'
                        }`}
                      >
                        <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          isActive ? 'bg-blue-600 scale-125' : 'bg-blue-300 group-hover:bg-blue-400'
                        }`} />
                        <span className="text-sm font-medium">{link.name}</span>
                        {isActive && (
                          <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile Auth Links for non-logged in users */}
        {!user && (
          <div className="pt-4 border-t border-purple-100">
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/login"
                className="flex items-center justify-center space-x-2 p-3 rounded-2xl font-semibold transition-all duration-300 border-2 border-purple-200 text-purple-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-purple-700 hover:text-white hover:border-purple-600 hover:shadow-lg text-center"
              >
                <User size={18} />
                <span className="font-medium">Sign In</span>
              </Link>
              <Link
                to="/signup"
                className="flex items-center justify-center space-x-2 p-3 rounded-2xl font-semibold transition-all duration-300 bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 border-2 border-purple-700 shadow-lg hover:shadow-xl text-center transform hover:scale-[1.02]"
              >
                <Crown size={18} />
                <span className="font-medium">Get Started</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </motion.nav>
  )}
</AnimatePresence>
    </motion.header>
  );
};

export default Header;