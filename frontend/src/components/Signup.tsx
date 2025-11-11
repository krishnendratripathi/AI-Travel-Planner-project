import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, User, Crown, Sparkles, Gem, Brain, Navigation } from 'lucide-react';

const Signup: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!isFormValid) {
      setError('Please fill in all fields correctly');
      return;
    }

    setIsLoading(true);

    try {
      await signup(formData.name, formData.email, formData.password);
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const passwordsMatch = formData.password === formData.confirmPassword;
  const isFormValid = formData.name && formData.email && formData.password && formData.confirmPassword && passwordsMatch;

  // Floating luxury elements
  const floatingElements = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 3,
    size: 6 + Math.random() * 8,
    type: i % 3
  }));

  // If success, show luxury success message
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating diamonds */}
          {floatingElements.map((element) => (
            <motion.div
              key={element.id}
              className={`absolute ${
                element.type === 0 ? 'bg-gradient-to-r from-cyan-400 to-blue-400' :
                element.type === 1 ? 'bg-gradient-to-r from-purple-400 to-pink-400' :
                'bg-gradient-to-r from-emerald-400 to-teal-400'
              } rounded-full`}
              style={{
                left: `${element.x}%`,
                top: `${element.y}%`,
                width: `${element.size}px`,
                height: `${element.size}px`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: element.duration,
                delay: element.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-md w-full text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-12 border border-white/10 relative overflow-hidden"
          >
            {/* Animated border */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl"
            />
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6 relative overflow-hidden shadow-2xl"
            >
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <Crown className="w-10 h-10 text-white relative z-10" />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-3xl font-bold text-white mb-4"
            >
              Welcome to Voyage Elite!
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-lg text-cyan-100 font-light mb-6"
            >
              Your luxury travel experience begins now
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex justify-center"
            >
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating luxury elements */}
        {floatingElements.map((element) => (
          <motion.div
            key={element.id}
            className={`absolute ${
              element.type === 0 ? 'bg-gradient-to-r from-cyan-400/40 to-blue-400/40' :
              element.type === 1 ? 'bg-gradient-to-r from-purple-400/40 to-pink-400/40' :
              'bg-gradient-to-r from-emerald-400/40 to-teal-400/40'
            } rounded-full backdrop-blur-sm`}
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              width: `${element.size}px`,
              height: `${element.size}px`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: element.duration,
              delay: element.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -30, 0],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <Link to="/" className="inline-flex items-center space-x-4 mb-8 group">
            <motion.div
              whileHover={{ 
                scale: 1.1,
                rotate: 360,
                transition: { duration: 0.6 }
              }}
              className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-cyan-500/25 transition-all duration-500 relative overflow-hidden"
            >
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <Navigation className="w-8 h-8 text-white relative z-10" />
            </motion.div>
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-[length:200%] bg-clip-text text-transparent animate-gradient"
              >
                Voyage Elite
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-sm text-cyan-300 font-light tracking-wider"
              >
                AI TRAVEL PLANNER
              </motion.div>
            </div>
          </Link>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: "spring" }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 px-6 py-3 rounded-2xl mb-8 backdrop-blur-lg"
          >
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <span className="text-cyan-300 font-semibold text-sm tracking-wide">PREMIUM MEMBERSHIP</span>
          </motion.div>

          <motion.h2 
            className="text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            Begin Your
            <motion.span
              animate={{ 
                backgroundPosition: ['0%', '200%'],
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-[length:200%] bg-clip-text text-transparent"
            >
              Journey
            </motion.span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-cyan-100 font-light tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            Where artificial intelligence meets unparalleled luxury
          </motion.p>
        </motion.div>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-white/10 relative overflow-hidden group"
        >
          {/* Animated border gradient */}
          <motion.div
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Error Message */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                className="mb-6 p-4 bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-400/30 rounded-2xl backdrop-blur-lg"
              >
                <div className="flex items-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center mr-4 flex-shrink-0 border border-red-400/30"
                  >
                    <span className="text-red-400 text-lg">✕</span>
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-red-200 text-sm font-medium">{error}</p>
                    {error.includes('already have an account') && (
                      <div className="mt-2">
                        <Link 
                          to="/login" 
                          className="text-red-300 hover:text-red-200 font-semibold text-sm transition-colors duration-300 underline"
                        >
                          Access existing account
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="group"
              >
                <label htmlFor="name" className="block text-sm font-semibold text-cyan-100 mb-3 tracking-wide">
                  FULL NAME
                </label>
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                  >
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full px-6 py-5 border border-cyan-400/20 placeholder-cyan-200/50 text-white rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/30 focus:border-cyan-400/50 transition-all duration-500 bg-white/5 backdrop-blur-lg"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      disabled={isLoading}
                    />
                    <div className="absolute right-5 top-1/2 transform -translate-y-1/2">
                      <User className="w-5 h-5 text-cyan-400" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1 }}
                className="group"
              >
                <label htmlFor="email" className="block text-sm font-semibold text-cyan-100 mb-3 tracking-wide">
                  EMAIL ADDRESS
                </label>
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                  >
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full px-6 py-5 border border-cyan-400/20 placeholder-cyan-200/50 text-white rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/30 focus:border-cyan-400/50 transition-all duration-500 bg-white/5 backdrop-blur-lg"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      disabled={isLoading}
                    />
                    <div className="absolute right-5 top-1/2 transform -translate-y-1/2">
                      <Mail className="w-5 h-5 text-cyan-400" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="group"
              >
                <label htmlFor="password" className="block text-sm font-semibold text-cyan-100 mb-3 tracking-wide">
                  PASSWORD
                </label>
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                  >
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      className="w-full px-6 py-5 border border-cyan-400/20 placeholder-cyan-200/50 text-white rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-500/30 focus:border-cyan-400/50 transition-all duration-500 bg-white/5 backdrop-blur-lg pr-14"
                      placeholder="Create secure password"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      disabled={isLoading}
                    />
                    <div className="absolute right-5 top-1/2 transform -translate-y-1/2 flex items-center space-x-3">
                      <button
                        type="button"
                        className="text-cyan-400 hover:text-cyan-300 hover:scale-110 transition-all duration-300"
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                      <Lock className="w-4 h-4 text-cyan-400" />
                    </div>
                  </motion.div>
                </div>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-xs text-cyan-300/70 font-light tracking-wide"
                >
                  Minimum 8 characters with special characters
                </motion.p>
              </motion.div>

              {/* Confirm Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3 }}
                className="group"
              >
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-cyan-100 mb-3 tracking-wide">
                  CONFIRM PASSWORD
                </label>
                <div className="relative">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative"
                  >
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      required
                      className={`w-full px-6 py-5 border placeholder-cyan-200/50 text-white rounded-2xl focus:outline-none focus:ring-4 transition-all duration-500 bg-white/5 backdrop-blur-lg pr-14 ${
                        formData.confirmPassword 
                          ? passwordsMatch 
                            ? 'border-emerald-400/50 focus:ring-emerald-500/30' 
                            : 'border-red-400/50 focus:ring-red-500/30'
                          : 'border-cyan-400/20 focus:ring-cyan-500/30 focus:border-cyan-400/50'
                      }`}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      disabled={isLoading}
                    />
                    <div className="absolute right-5 top-1/2 transform -translate-y-1/2 flex items-center space-x-3">
                      <button
                        type="button"
                        className="text-cyan-400 hover:text-cyan-300 hover:scale-110 transition-all duration-300"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                      <Lock className="w-4 h-4 text-cyan-400" />
                    </div>
                  </motion.div>
                </div>
                {formData.confirmPassword && !passwordsMatch && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-xs text-red-400 flex items-center font-light tracking-wide"
                  >
                    <span className="w-2 h-2 bg-red-400 rounded-full mr-2"></span>
                    Passwords do not match
                  </motion.p>
                )}
                {formData.confirmPassword && passwordsMatch && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 text-xs text-emerald-400 flex items-center font-light tracking-wide"
                  >
                    <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
                    Passwords match perfectly
                  </motion.p>
                )}
              </motion.div>
            </div>

            {/* Terms and Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="flex items-start space-x-4 p-4 bg-white/5 rounded-2xl border border-white/5"
            >
              <motion.input
                whileHover={{ scale: 1.1 }}
                id="terms"
                name="terms"
                type="checkbox"
                required
                className="h-6 w-6 text-cyan-500 focus:ring-cyan-500 border-cyan-400/30 rounded-xl transition duration-300 bg-white/5 mt-1 flex-shrink-0"
                disabled={isLoading}
              />
              <label htmlFor="terms" className="block text-sm text-cyan-100 font-light leading-relaxed">
                I agree to the{' '}
                <a href="#" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-300">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-300">
                  Privacy Policy
                </a>
                , and acknowledge that my data will be processed in accordance with Voyage Elite's luxury standards.
              </label>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
            >
              <motion.button
                type="submit"
                disabled={!isFormValid || isLoading}
                whileHover={!isFormValid || isLoading ? {} : { 
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                whileTap={!isFormValid || isLoading ? {} : { scale: 0.98 }}
                className={`group relative w-full flex justify-center items-center py-6 px-8 border text-xl font-bold rounded-2xl text-white transition-all duration-500 transform shadow-2xl overflow-hidden ${
                  !isFormValid || isLoading
                    ? 'bg-slate-700 border-slate-600 cursor-not-allowed opacity-50'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 border-cyan-400/30 focus:outline-none focus:ring-4 focus:ring-cyan-500/40'
                }`}
              >
                {/* Animated shimmer */}
                <motion.div
                  animate={{ 
                    x: ['-100%', '100%'],
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />

                {isLoading ? (
                  <div className="flex items-center space-x-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-7 h-7 border-2 border-white border-t-transparent rounded-full"
                    />
                    <span className="tracking-wide">Crafting Your Experience...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <span className="tracking-wide">Begin Luxury Journey</span>
                    <motion.span
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-lg"
                    >
                      →
                    </motion.span>
                  </div>
                )}
              </motion.button>
            </motion.div>

            {/* Login Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="text-center pt-4"
            >
              <p className="text-cyan-200/80 font-light tracking-wide">
                Already part of the elite?{' '}
                <Link 
                  to="/login" 
                  className="font-semibold text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:underline"
                >
                  Access Your Account
                </Link>
              </p>
            </motion.div>
          </form>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="text-center"
        >
          <p className="text-sm text-cyan-300/60 font-light tracking-wide">
            © 2024 Voyage Elite. Experience travel redefined through AI excellence.
          </p>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <div className="absolute bottom-8 left-8 text-cyan-300/40 text-sm font-light tracking-wide">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✦ Premium Experience
        </motion.div>
      </div>
      <div className="absolute top-8 right-8 text-cyan-300/40 text-sm font-light tracking-wide">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 2 }}
        >
          ✦ AI Powered
        </motion.div>
      </div>
    </div>
  );
};

export default Signup;