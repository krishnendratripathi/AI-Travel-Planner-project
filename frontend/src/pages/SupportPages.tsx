import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, 
  Book, 
  Shield, 
  Users, 
  Mail, 
  ArrowLeft,
  Phone,
  MessageCircle,
  Clock,
  CheckCircle,
  Globe,
  Award,
  Heart,
  Star,
  Zap,
  DollarSign
} from 'lucide-react';

// Image URLs for support pages
const supportImages = [
  'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1572021335469-31706a17aaef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

const communityImages = [
  'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1511632765486-a01980e01a18?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

// Enhanced Page Layout with highlighted background
const PageLayout: React.FC<{ 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  children?: React.ReactNode;
  background?: string;
}> = ({ 
  title, 
  description, 
  icon,
  children,
  background = "from-gray-50 via-blue-50 to-cyan-50"
}) => (
 <div
  className={`min-h-screen bg-gradient-to-br ${background} relative overflow-hidden pt-20`}
>

    {/* Enhanced Animated background elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-blue-300/20 rounded-full blur-3xl"
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-48 h-48 bg-purple-300/20 rounded-full blur-3xl"
        animate={{
          y: [0, 30, 0],
          x: [0, -15, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-32 h-32 bg-cyan-300/20 rounded-full blur-2xl"
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 6
        }}
      />
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(120, 119, 198, 0.3) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(120, 119, 198, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Link to="/" className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 mb-8 transition-all duration-300 group bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg hover:shadow-xl border border-white/20">
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-semibold">Back to Home</span>
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <motion.div
          className="flex justify-center mb-6"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              {icon}
            </div>
            <motion.div
              className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full border-4 border-white shadow-lg"
              animate={{ scale: [1, 1.3, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </div>
        </motion.div>
        <motion.h1 
          className="text-6xl font-bold text-gray-800 mb-6 font-serif bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {title}
        </motion.h1>
        <motion.p 
          className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {description}
        </motion.p>
      </motion.div>

      {children}
    </div>
  </div>
);

// Enhanced Floating card component
const FloatingCard: React.FC<{ 
  children: React.ReactNode; 
  delay?: number;
  imageUrl?: string;
  imageAlt?: string;
}> = ({ children, delay = 0, imageUrl, imageAlt }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ 
      y: -8,
      scale: 1.02,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }}
    className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group"
  >
    {imageUrl && (
      <div className="h-48 relative overflow-hidden">
        <img 
          src={imageUrl} 
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
      </div>
    )}
    {children}
  </motion.div>
);

export const HelpCenter: React.FC = () => (
  <PageLayout
    title="Help Center"
    description="Get instant answers to your travel questions. Our comprehensive help center is designed to make your travel planning seamless and stress-free."
    icon={<HelpCircle className="w-12 h-12 text-white" />}
    background="from-blue-100 via-indigo-100 to-purple-100"
  >
    {/* Quick Stats */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
    >
      {[
        { icon: <CheckCircle className="w-6 h-6" />, value: "95%", label: "Resolution Rate" },
        { icon: <Clock className="w-6 h-6" />, value: "< 2min", label: "Avg Response Time" },
        { icon: <Users className="w-6 h-6" />, value: "50K+", label: "Travelers Helped" },
        { icon: <Award className="w-6 h-6" />, value: "4.8/5", label: "Satisfaction" }
      ].map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + index * 0.1 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-200/50 shadow-lg"
        >
          <div className="text-blue-600 mb-2 flex justify-center">{stat.icon}</div>
          <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
          <div className="text-sm text-gray-600">{stat.label}</div>
        </motion.div>
      ))}
    </motion.div>

    <div className="grid md:grid-cols-2 gap-8 mb-12">
      {[
        {
          icon: <Book className="w-8 h-8 text-blue-600" />,
          title: "Getting Started",
          questions: ["How to create my first trip?", "Account setup guide", "Understanding features", "Mobile app tutorial"],
          image: supportImages[0]
        },
        {
          icon: <Shield className="w-8 h-8 text-green-600" />,
          title: "Booking & Payments",
          questions: ["Payment methods accepted", "Booking confirmation", "Cancellation policies", "Refund process"],
          image: supportImages[1]
        },
        {
          icon: <Users className="w-8 h-8 text-purple-600" />,
          title: "Group Travel",
          questions: ["Managing group bookings", "Splitting costs", "Group coordination", "Member invitations"],
          image: supportImages[2]
        },
        {
          icon: <Globe className="w-8 h-8 text-orange-600" />,
          title: "Travel Planning",
          questions: ["Creating itineraries", "Finding accommodations", "Transportation options", "Local experiences"],
          image: supportImages[3]
        }
      ].map((category, index) => (
        <FloatingCard key={category.title} delay={index * 0.1} imageUrl={category.image} imageAlt={category.title}>
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              {category.icon}
              <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
            </div>
            <ul className="space-y-3">
              {category.questions.map((question, qIndex) => (
                <motion.li 
                  key={qIndex}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 + qIndex * 0.05 }}
                  className="flex items-center space-x-3 text-gray-600 hover:text-gray-800 transition-colors duration-300 cursor-pointer group/item"
                >
                  <CheckCircle size={18} className="text-green-500 flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300" />
                  <span className="group-hover/item:translate-x-1 transition-transform duration-300">{question}</span>
                </motion.li>
              ))}
            </ul>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
            >
              View All Articles
            </motion.button>
          </div>
        </FloatingCard>
      ))}
    </div>

    {/* Emergency Support Section */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-8 text-white text-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative">
        <h3 className="text-2xl font-bold mb-4">24/7 Emergency Support</h3>
        <p className="text-red-100 mb-6 max-w-2xl mx-auto">
          Need immediate assistance during your travels? Our emergency support team is available around the clock.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-red-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
          >
            Emergency Hotline
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors duration-300"
          >
            Live Chat Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  </PageLayout>
);

export const TravelGuides: React.FC = () => (
  <PageLayout
    title="Travel Guides"
    description="Master the art of travel with our comprehensive guides. From packing tips to cultural insights, become a savvy traveler with our expert resources."
    icon={<Book className="w-12 h-12 text-white" />}
    background="from-emerald-100 via-green-100 to-teal-100"
  >
    <div className="max-w-6xl mx-auto">
      {/* Featured Guides */}
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {[
          {
            title: "Ultimate Packing Guide",
            description: "Learn how to pack like a pro for any destination and season. Never overpack again!",
            image: "https://images.unsplash.com/photo-1583672722708-9088c5c8e2af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            duration: "15 min read",
            level: "Beginner"
          },
          {
            title: "Budget Travel Masterclass",
            description: "Discover secrets to traveling the world without breaking the bank. Luxury experiences on a budget.",
            image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            duration: "25 min read",
            level: "Intermediate"
          }
        ].map((guide, index) => (
          <FloatingCard key={guide.title} delay={index * 0.2} imageUrl={guide.image} imageAlt={guide.title}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  guide.level === "Beginner" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                }`}>
                  {guide.level}
                </span>
                <span className="text-sm text-gray-500">{guide.duration}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{guide.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{guide.description}</p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-teal-600 transition-all duration-300"
              >
                Read Guide
              </motion.button>
            </div>
          </FloatingCard>
        ))}
      </div>

      {/* Guide Categories */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Essential Travel Resources</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <Book className="w-6 h-6" />,
              title: "Packing Checklists",
              count: "12 guides"
            },
            {
              icon: <Shield className="w-6 h-6" />,
              title: "Safety Guides",
              count: "8 guides"
            },
            {
              icon: <Globe className="w-6 h-6" />,
              title: "Cultural Etiquette",
              count: "15 guides"
            },
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Quick Tips",
              count: "25 guides"
            },
            {
              icon: <DollarSign className="w-6 h-6" />,
              title: "Budget Planning",
              count: "10 guides"
            },
            {
              icon: <Star className="w-6 h-6" />,
              title: "Local Cuisine",
              count: "18 guides"
            },
            {
              icon: <Users className="w-6 h-6" />,
              title: "Solo Travel",
              count: "7 guides"
            },
            {
              icon: <Heart className="w-6 h-6" />,
              title: "Family Travel",
              count: "9 guides"
            }
          ].map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-3 p-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl hover:from-green-100 hover:to-teal-100 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <div className="text-white">
                  {category.icon}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{category.title}</h3>
                <p className="text-sm text-gray-600">{category.count}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </PageLayout>
);

export const SafetyTrust: React.FC = () => (
  <PageLayout
    title="Safety & Trust"
    description="Your security is our foundation. We implement the highest standards to ensure every journey is safe, secure, and trustworthy."
    icon={<Shield className="w-12 h-12 text-white" />}
    background="from-green-100 via-emerald-100 to-blue-100"
  >
    <div className="max-w-4xl mx-auto">
      {/* Trust Indicators */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid md:grid-cols-3 gap-6 mb-12"
      >
        {[
          { icon: <Shield className="w-8 h-8" />, value: "SSL Encrypted", label: "Secure Payments" },
          { icon: <CheckCircle className="w-8 h-8" />, value: "Verified", label: "All Partners" },
          { icon: <Award className="w-8 h-8" />, value: "A+ Rated", label: "Security Score" }
        ].map((indicator, index) => (
          <motion.div
            key={indicator.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-200/50 shadow-lg"
          >
            <div className="text-green-600 mb-3 flex justify-center">{indicator.icon}</div>
            <div className="text-xl font-bold text-gray-800 mb-1">{indicator.value}</div>
            <div className="text-sm text-gray-600">{indicator.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Safety Commitment</h2>
        
        <div className="space-y-6">
          {[
            {
              title: "Verified Partners & Services",
              description: "Every travel partner undergoes rigorous background checks and continuous monitoring to ensure the highest standards of safety and reliability.",
              icon: <CheckCircle className="w-6 h-6 text-green-600" />
            },
            {
              title: "Secure Payment Protection",
              description: "Your financial information is protected with bank-level encryption and we never store sensitive payment data on our servers.",
              icon: <Shield className="w-6 h-6 text-blue-600" />
            },
            {
              title: "24/7 Global Support",
              description: "Round-the-clock customer support and emergency assistance available in multiple languages across all time zones.",
              icon: <Clock className="w-6 h-6 text-purple-600" />
            },
            {
              title: "Comprehensive Travel Insurance",
              description: "Automatic travel insurance options with coverage for medical emergencies, trip cancellations, and lost belongings.",
              icon: <Heart className="w-6 h-6 text-red-600" />
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex items-start space-x-4 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </PageLayout>
);

export const Community: React.FC = () => (
  <PageLayout
    title="Community"
    description="Join a global network of passionate travelers. Share stories, get inspired, and connect with like-minded adventurers from around the world."
    icon={<Users className="w-12 h-12 text-white" />}
    background="from-purple-100 via-pink-100 to-red-100"
  >
    <div className="max-w-6xl mx-auto">
      {/* Community Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {[
          { icon: <Users className="w-6 h-6" />, value: "75K+", label: "Active Members" },
          { icon: <Globe className="w-6 h-6" />, value: "150+", label: "Countries" },
          { icon: <Book className="w-6 h-6" />, value: "25K+", label: "Travel Stories" },
          { icon: <Star className="w-6 h-6" />, value: "4.9/5", label: "Community Rating" }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center border border-gray-200/50 shadow-lg"
          >
            <div className="text-purple-600 mb-2 flex justify-center">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Featured Community Stories */}
      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {[
          {
            title: "Solo Female Travel Across Asia",
            author: "Sarah Chen",
            excerpt: "How I safely traveled through 8 Asian countries alone and made lifelong friends along the way...",
            image: communityImages[0],
            likes: "2.4K",
            comments: "156"
          },
          {
            title: "Family Adventure in Scandinavia",
            author: "The Rodriguez Family",
            excerpt: "Traveling with three kids taught us more about the world than any guidebook ever could...",
            image: communityImages[1],
            likes: "1.8K",
            comments: "89"
          }
        ].map((story, index) => (
          <FloatingCard key={story.title} delay={index * 0.2} imageUrl={story.image} imageAlt={story.title}>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{story.title}</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">{story.excerpt}</p>
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>By {story.author}</span>
                <div className="flex items-center space-x-4">
                  <span>❤ {story.likes}</span>
                  <span>💬 {story.comments}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
              >
                Read Full Story
              </motion.button>
            </div>
          </FloatingCard>
        ))}
      </div>

      {/* Community Features */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 text-white text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <h3 className="text-2xl font-bold mb-4">Ready to Join Our Community?</h3>
          <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
            Connect with fellow travelers, share your adventures, and get personalized recommendations from our global network.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-purple-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Join Now - It's Free!
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl font-bold hover:bg-white/10 transition-colors duration-300"
            >
              Browse Stories
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  </PageLayout>
);

export const ContactUs: React.FC = () => (
  <PageLayout
    title="Contact Us"
    description="We're here to help you create unforgettable journeys. Reach out to our travel experts for personalized assistance and support."
    icon={<Mail className="w-12 h-12 text-white" />}
    background="from-cyan-100 via-blue-100 to-indigo-100"
  >
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h2>
          
          <div className="space-y-6">
            {[
              {
                icon: <Phone className="w-8 h-8 text-blue-600" />,
                title: "Phone Support",
                details: "+1 (555) 123-4567",
                description: "Mon-Fri, 9AM-6PM EST",
                emergency: "24/7 Emergency Line Available"
              },
              {
                icon: <Mail className="w-8 h-8 text-green-600" />,
                title: "Email Us",
                details: "support@travelplanner.com",
                description: "Response within 2 hours",
                emergency: "Priority support for bookings"
              },
              {
                icon: <MessageCircle className="w-8 h-8 text-purple-600" />,
                title: "Live Chat",
                details: "Available 24/7",
                description: "Instant connection with experts",
                emergency: "Fastest response time"
              }
            ].map((contact, index) => (
              <motion.div
                key={contact.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  {contact.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 text-lg mb-1">{contact.title}</h3>
                  <p className="text-gray-600 font-medium mb-1">{contact.details}</p>
                  <p className="text-sm text-gray-500 mb-2">{contact.description}</p>
                  <p className="text-xs text-green-600 font-semibold">{contact.emergency}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Office Information */}
          <div className="mt-8 p-6 bg-gray-50 rounded-xl">
            <h3 className="font-semibold text-gray-800 mb-3">Global Offices</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>🌍 New York • London • Tokyo • Sydney</p>
              <p>🕒 24/7 Global Support Coverage</p>
              <p>🌐 Multilingual Support Team</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
          
          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Your first name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Your last name"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300">
                <option>General Inquiry</option>
                <option>Booking Assistance</option>
                <option>Technical Support</option>
                <option>Partnership</option>
                <option>Emergency Support</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea 
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="How can we help you create your perfect journey?"
              />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  </PageLayout>
);