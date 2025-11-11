import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, Crown, Sparkles, Gem } from 'lucide-react';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { login, error: authError, clearError, rateLimitInfo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the intended destination or default to dashboard
  const from = (location.state as any)?.from?.pathname || '/';

  // Clear errors when user starts typing
  useEffect(() => {
    if (error || authError) {
      clearError();
      setError('');
    }
  }, [formData.email, formData.password]);

  // Sync with AuthContext errors
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    clearError();

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    try {
      await login(formData.email, formData.password);
      
      // ✅ Use navigate instead of window.location.href for SPA behavior
      console.log('✅ Login successful, navigating to:', from);
      navigate(from, { replace: true });
      
    } catch (err: any) {
      console.error('Login error:', err);
      
      // More specific error messages
      if (err.message.includes('Too many requests') || err.message.includes('Too many login attempts')) {
        // Error is already handled by AuthContext, just set a generic message
        setError('Too many login attempts. Please try again later.');
      } else if (err.message.includes('Invalid credentials') || err.message.includes('401')) {
        setError('Invalid email or password. Please try again.');
      } else if (err.message.includes('Network') || err.message.includes('Failed to fetch')) {
        setError('Network error. Please check your connection and try again.');
      } else {
        setError(err.message || 'Login failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (error) {
      setError('');
      clearError();
    }
  };

  // Calculate if form should be disabled due to rate limiting
  const isRateLimited = rateLimitInfo && rateLimitInfo.timeLeft > 0;
  const isFormDisabled = isLoading || isRateLimited;

  // Floating particles animation
  const floatingParticles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2
  }));

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Particles */}
        {floatingParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-amber-400/30 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Animated Gradient Orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-10 w-80 h-80 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -30, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl"
        />

        {/* Geometric Patterns */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-amber-400/30 rotate-45"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 border-2 border-cyan-400/30 rotate-12"></div>
          <div className="absolute top-3/4 left-3/4 w-16 h-16 border-2 border-emerald-400/30 rotate-45"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <Link to="/" className="inline-flex items-center space-x-3 mb-8 group">
            <motion.div
              whileHover={{ 
                scale: 1.1,
                rotate: 360,
                transition: { duration: 0.5 }
              }}
              className="w-14 h-14 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-amber-500/25 transition-all duration-500 relative overflow-hidden"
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
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <Crown className="w-6 h-6 text-white relative z-10" />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold bg-gradient-to-r from-amber-400 via-cyan-400 to-amber-400 bg-[length:200%] bg-clip-text text-transparent animate-gradient"
            >
              AI Travel Planner
            </motion.span>
          </Link>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/30 px-4 py-2 rounded-full mb-6 backdrop-blur-sm"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 font-semibold text-sm">PREMIUM ACCESS</span>
          </motion.div>

          <motion.h2 
            className="text-5xl font-bold text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Welcome Back
          </motion.h2>
          <motion.p 
            className="text-lg text-cyan-100 font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Continue your luxury journey
          </motion.p>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/10 hover:border-amber-400/30 transition-all duration-500 relative overflow-hidden"
        >
          {/* Form Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-400 rounded-full blur-2xl"></div>
          </div>

          {/* Rate Limit Message */}
          <AnimatePresence>
            {rateLimitInfo && rateLimitInfo.timeLeft > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mb-6 p-4 bg-amber-500/10 border border-amber-400/30 rounded-2xl backdrop-blur-sm"
              >
                <div className="flex items-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-8 h-8 bg-amber-500/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0 border border-amber-400/30"
                  >
                    <span className="text-amber-300 text-sm">⏰</span>
                  </motion.div>
                  <div>
                    <p className="text-amber-200 text-sm font-medium">
                      Rate limit exceeded: {rateLimitInfo.attempts}/5 attempts
                    </p>
                    <p className="text-amber-300/80 text-xs mt-1">
                      Please wait {rateLimitInfo.timeLeft} minute{rateLimitInfo.timeLeft !== 1 ? 's' : ''} before trying again
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Message */}
          <AnimatePresence>
            {error && !rateLimitInfo && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="mb-6 p-4 bg-red-500/10 border border-red-400/30 rounded-2xl backdrop-blur-sm"
              >
                <div className="flex items-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0 border border-red-400/30"
                  >
                    <span className="text-red-300 text-sm">!</span>
                  </motion.div>
                  <p className="text-red-200 text-sm font-medium">{error}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
            <div className="space-y-5">
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label htmlFor="email" className="block text-sm font-semibold text-cyan-100 mb-3">
                  Email Address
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
                      className={`w-full px-5 py-5 border placeholder-cyan-200/50 text-white rounded-2xl focus:outline-none focus:ring-4 transition-all duration-500 bg-white/5 backdrop-blur-sm ${
                        isRateLimited 
                          ? 'border-slate-600 bg-slate-800/50 cursor-not-allowed' 
                          : 'border-white/10 focus:border-amber-400/50 focus:ring-amber-500/20'
                      }`}
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      disabled={isFormDisabled}
                      autoComplete="email"
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                      <Mail className={`w-5 h-5 ${isRateLimited ? 'text-slate-500' : 'text-cyan-400'}`} />
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                <label htmlFor="password" className="block text-sm font-semibold text-cyan-100 mb-3">
                  Password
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
                      className={`w-full px-5 py-5 border placeholder-cyan-200/50 text-white rounded-2xl focus:outline-none focus:ring-4 transition-all duration-500 bg-white/5 backdrop-blur-sm pr-12 ${
                        isRateLimited 
                          ? 'border-slate-600 bg-slate-800/50 cursor-not-allowed' 
                          : 'border-white/10 focus:border-amber-400/50 focus:ring-amber-500/20'
                      }`}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      disabled={isFormDisabled}
                      autoComplete="current-password"
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                      <button
                        type="button"
                        className={`transition-all duration-300 ${
                          isRateLimited 
                            ? 'text-slate-500 cursor-not-allowed' 
                            : 'text-cyan-400 hover:text-amber-400 hover:scale-110'
                        }`}
                        onClick={() => setShowPassword(!showPassword)}
                        disabled={isFormDisabled}
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                      <Lock className={`w-4 h-4 ${isRateLimited ? 'text-slate-500' : 'text-cyan-400'}`} />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Remember Me & Forgot Password */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center">
                <motion.input
                  whileHover={{ scale: 1.1 }}
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className={`h-5 w-5 text-amber-500 focus:ring-amber-500 border-white/30 rounded-xl transition duration-300 bg-white/5 ${
                    isRateLimited ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  disabled={isFormDisabled}
                />
                <label 
                  htmlFor="remember-me" 
                  className={`ml-3 block text-sm font-medium ${
                    isRateLimited ? 'text-slate-400' : 'text-cyan-100'
                  }`}
                >
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <Link 
                  to="/forgot-password" 
                  className={`font-semibold transition-all duration-300 ${
                    isRateLimited 
                      ? 'text-slate-400 cursor-not-allowed' 
                      : 'text-amber-400 hover:text-amber-300 hover:underline'
                  }`}
                >
                  Forgot password?
                </Link>
              </div>
            </motion.div>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <motion.button
                type="submit"
                disabled={isFormDisabled}
                whileHover={!isFormDisabled ? { scale: 1.02 } : {}}
                whileTap={!isFormDisabled ? { scale: 0.98 } : {}}
                className={`group relative w-full flex justify-center items-center py-5 px-6 border text-lg font-semibold rounded-2xl text-white transition-all duration-500 transform shadow-2xl overflow-hidden ${
                  isRateLimited
                    ? 'bg-slate-700 border-slate-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 border-amber-400/30 focus:outline-none focus:ring-4 focus:ring-amber-500/30'
                }`}
              >
                {/* Animated background */}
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

                {isRateLimited ? (
                  <motion.div
                    animate={{ pulse: 1 }}
                    className="flex items-center"
                  >
                    <span className="mr-2">⏰</span>
                    Rate Limited
                    <span className="ml-2">({rateLimitInfo.timeLeft}m)</span>
                  </motion.div>
                ) : isLoading ? (
                  <div className="flex items-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mr-3"
                    />
                    <span>Accessing Your Account...</span>
                  </div>
                ) : (
                  <div className="flex items-center">
                    <span>Unlock Experience</span>
                    <motion.span
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="ml-2"
                    >
                      →
                    </motion.span>
                  </div>
                )}
              </motion.button>
            </motion.div>

            {/* Divider - Hide when rate limited */}
            {!isRateLimited && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-3 bg-transparent text-cyan-200/70 font-light">Or continue with</span>
                  </div>
                </div>

                {/* Social Login */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/20 rounded-2xl bg-white/5 text-sm font-medium text-cyan-100 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full inline-flex justify-center items-center py-3 px-4 border border-white/20 rounded-2xl bg-white/5 text-sm font-medium text-cyan-100 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
                  >
                    <Gem className="w-5 h-5 mr-2 text-cyan-400" />
                    Apple
                  </motion.button>
                </div>
              </motion.div>
            )}
          </form>

          {/* Sign Up Link */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-8 text-center relative z-10"
          >
            <p className={`${isRateLimited ? 'text-slate-400' : 'text-cyan-200/80'} font-light`}>
              Don't have an account?{' '}
              <Link 
                to="/signup" 
                className={`font-semibold transition-all duration-300 hover:underline ${
                  isRateLimited 
                    ? 'text-slate-400 cursor-not-allowed' 
                    : 'text-amber-400 hover:text-amber-300'
                }`}
              >
                Join the Elite
              </Link>
            </p>
          </motion.div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center"
        >
          <p className="text-sm text-cyan-200/60 font-light">
            By signing in, you agree to our{' '}
            <a href="#" className="text-amber-400 hover:text-amber-300 transition-colors duration-300">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="#" className="text-amber-400 hover:text-amber-300 transition-colors duration-300">
              Privacy Policy
            </a>
          </p>
        </motion.div>
      </div>

      {/* Floating Luxury Elements */}
      <div className="absolute bottom-8 left-8 text-cyan-200/40 text-sm font-light">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          ✨ Premium Experience
        </motion.div>
      </div>
      <div className="absolute top-8 right-8 text-cyan-200/40 text-sm font-light">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 2 }}
        >
          🏆 Elite Access
        </motion.div>
      </div>
    </div>
  );
};

export default Login;