import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Mountain, 
  Crown, 
  Users, 
  User, 
  MapPin, 
  ArrowLeft, 
  Star, 
  Clock,
  Compass,
  Award,
  Shield,
  Heart,
  Hotel,
  Utensils,
  Plane
} from 'lucide-react';

// Image URLs for different categories
const adventureImages = [
  'https://images.unsplash.com/photo-1464822759849-e30de5fe7b8a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

const luxuryImages = [
  'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

const destinationImages = [
  'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

const groupTravelImages = [
  'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

const soloTravelImages = [
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'
];

// Enhanced Page Layout with more highlighting background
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
  <div className={`min-h-screen bg-gradient-to-br ${background} relative overflow-hidden pt-20`}>
    {/* Enhanced Animated background elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating gradient orbs */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-purple-300/20 rounded-full blur-3xl"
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
        className="absolute bottom-20 right-10 w-48 h-48 bg-blue-300/20 rounded-full blur-3xl"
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
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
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
          className="text-6xl font-bold text-gray-800 mb-6 font-serif bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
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

// Enhanced Floating card component with images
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

export const AdventureTrips: React.FC = () => (
  <PageLayout
    title="Adventure Trips"
    description="Embark on epic journeys that push boundaries and create lifelong memories. From mountain peaks to deep jungles, discover your next great adventure."
    icon={<Mountain className="w-12 h-12 text-white" />}
    background="from-green-100 via-emerald-100 to-cyan-100"
  >
    {/* Stats Section */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
    >
      {[
        { icon: <Compass className="w-6 h-6" />, value: "50+", label: "Destinations" },
        { icon: <Award className="w-6 h-6" />, value: "4.9/5", label: "Rating" },
        { icon: <Users className="w-6 h-6" />, value: "10K+", label: "Adventurers" },
        { icon: <Shield className="w-6 h-6" />, value: "100%", label: "Safety" }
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

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          title: "Himalayan Trekking Expedition",
          description: "Conquer the world's highest peaks with expert guides. Experience breathtaking views and remote mountain cultures.",
          difficulty: "Advanced",
          duration: "12-14 days",
          rating: 4.9,
          price: "Rs.20,000",
          features: ["Expert Mountain Guides", "All Equipment Provided", "Altitude Acclimatization", "Cultural Immersion"],
          image: adventureImages[0]
        },
        {
          title: "Amazon Jungle Exploration",
          description: "Navigate the world's largest rainforest. Discover exotic wildlife and learn survival skills from local tribes.",
          difficulty: "Intermediate",
          duration: "8-10 days",
          rating: 4.8,
          price: "Rs.25,000",
          features: ["Wildlife Spotting", "River Expeditions", "Tribal Encounters", "Survival Training"],
          image: adventureImages[1]
        },
        {
          title: "Sahara Desert Odyssey",
          description: "Journey through golden dunes under starry skies. Experience Bedouin culture and camel treks.",
          difficulty: "Beginner",
          duration: "6-8 days",
          rating: 4.7,
          price: "Rs.30,000",
          features: ["Camel Trekking", "Desert Camping", "Star Gazing", "Cultural Nights"],
          image: adventureImages[2]
        },
        {
          title: "Patagonian Glacier Trek",
          description: "Explore ice fields and turquoise lakes in one of Earth's last wild frontiers.",
          difficulty: "Advanced",
          duration: "10-12 days",
          rating: 4.9,
          price: "Rs.40,000",
          features: ["Glacier Hiking", "Ice Climbing", "Wildlife Photography", "Expert Guides"],
          image: adventureImages[3]
        },
        {
          title: "Volcano Climbing Adventure",
          description: "Ascend active volcanoes and witness incredible geological phenomena up close.",
          difficulty: "Intermediate",
          duration: "5-7 days",
          rating: 4.6,
          price: "Rs.45,000",
          features: ["Volcano Hiking", "Lava Viewing", "Geothermal Baths", "Safety Gear"],
          image: adventureImages[4]
        },
        {
          title: "Coral Reef Diving Safari",
          description: "Explore vibrant underwater worlds and marine biodiversity in pristine oceans.",
          difficulty: "Beginner",
          duration: "7-9 days",
          rating: 4.8,
          price: "Rs.30,000",
          features: ["Scuba Diving", "Marine Biology", "Coral Conservation", "Underwater Photography"],
          image: adventureImages[5]
        }
      ].map((trip, index) => (
        <FloatingCard 
          key={trip.title} 
          delay={index * 0.1}
          imageUrl={trip.image}
          imageAlt={trip.title}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-800">{trip.title}</h3>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold text-gray-600">{trip.rating}</span>
              </div>
            </div>
            <p className="text-gray-600 mb-4 leading-relaxed">{trip.description}</p>
            
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{trip.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>Small Groups</span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {trip.features.slice(0, 2).map((feature, featureIndex) => (
                <div key={featureIndex} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span className="text-sm text-gray-600">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-purple-600">{trip.price}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                trip.difficulty === "Advanced" ? "bg-red-100 text-red-800" :
                trip.difficulty === "Intermediate" ? "bg-yellow-100 text-yellow-800" :
                "bg-green-100 text-green-800"
              }`}>
                {trip.difficulty}
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore Adventure
            </motion.button>
          </div>
        </FloatingCard>
      ))}
    </div>

    {/* Call to Action */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      className="mt-16 text-center"
    >
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative">
          <h3 className="text-2xl font-bold mb-4">Ready for Your Next Adventure?</h3>
          <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
            Join thousands of adventurers who have transformed their lives through our carefully crafted expeditions.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300 shadow-lg"
          >
            Start Your Journey Today
          </motion.button>
        </div>
      </div>
    </motion.div>
  </PageLayout>
);

export const LuxuryGetaways: React.FC = () => (
  <PageLayout
    title="Luxury Getaways"
    description="Indulge in unparalleled luxury and sophistication. Experience world-class service, exclusive locations, and bespoke travel experiences crafted for the discerning traveler."
    icon={<Crown className="w-12 h-12 text-white" />}
    background="from-amber-100 via-orange-100 to-pink-100"
  >
    {/* Luxury Features Grid */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
    >
      {[
        {
          icon: <Hotel className="w-8 h-8" />,
          title: "5-Star Accommodations",
          description: "Exclusive stays at world-renowned luxury hotels and private villas"
        },
        {
          icon: <Utensils className="w-8 h-8" />,
          title: "Gourmet Dining",
          description: "Michelin-star restaurants and private chef experiences"
        },
        {
          icon: <Compass className="w-8 h-8" />,
          title: "Private Guides",
          description: "Dedicated expert guides for personalized experiences"
        },
        {
          icon: <Plane className="w-8 h-8" />,
          title: "First Class Travel",
          description: "Luxury transportation and seamless travel arrangements"
        },
        {
          icon: <Shield className="w-8 h-8" />,
          title: "VIP Treatment",
          description: "Priority access and exclusive privileges worldwide"
        },
        {
          icon: <Heart className="w-8 h-8" />,
          title: "Bespoke Itineraries",
          description: "Completely customized travel plans tailored to your preferences"
        }
      ].map((feature, index) => (
        <FloatingCard key={feature.title} delay={index * 0.1}>
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <div className="text-white">
                {feature.icon}
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
          </div>
        </FloatingCard>
      ))}
    </motion.div>

    {/* Luxury Experiences with Images */}
    <div className="grid lg:grid-cols-2 gap-8 mb-12">
      {[
        {
          title: "Private Island Retreat",
          price: "Rs.55,000",
          duration: "7 nights",
          description: "Exclusive access to a private island paradise with dedicated staff and bespoke services",
          highlights: ["Private Villa", "Personal Chef", "Yacht Access", "Spa Treatments"],
          image: luxuryImages[0]
        },
        {
          title: "European Grand Tour",
          price: "Rs.60,000",
          duration: "14 nights",
          description: "Luxury journey through Europe's most iconic destinations with VIP access and private tours",
          highlights: ["Chateau Stays", "Private Jet", "Wine Tasting", "Cultural Tours"],
          image: luxuryImages[1]
        }
      ].map((experience, index) => (
        <FloatingCard key={experience.title} delay={index * 0.2} imageUrl={experience.image} imageAlt={experience.title}>
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-800">{experience.title}</h3>
              <div className="text-right">
                <div className="text-2xl font-bold text-amber-600">{experience.price}</div>
                <div className="text-sm text-gray-500">{experience.duration}</div>
              </div>
            </div>
            <p className="text-gray-600 mb-4">{experience.description}</p>
            <div className="space-y-2 mb-4">
              {experience.highlights.map((highlight, highlightIndex) => (
                <div key={highlightIndex} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <span className="text-sm text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-amber-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-pink-600 transition-all duration-300"
            >
              Book Luxury Experience
            </motion.button>
          </div>
        </FloatingCard>
      ))}
    </div>
  </PageLayout>
);

export const GroupTravel: React.FC = () => (
  <PageLayout
    title="Group Travel"
    description="Create unforgettable memories with friends, family, or like-minded travelers. Perfect for celebrations, reunions, and shared adventures with exclusive group benefits."
    icon={<Users className="w-12 h-12 text-white" />}
    background="from-purple-100 via-indigo-100 to-blue-100"
  >
    {/* Enhanced content for GroupTravel with images */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          title: "Family Reunion in Bali",
          description: "Perfect multi-generational trip with activities for all ages in tropical paradise.",
          image: groupTravelImages[0],
          groupSize: "8-15 people",
          price: "Rs.10,500",
          duration: "7 days",
          rating: 4.8
        },
        {
          title: "Friends European Tour",
          description: "Explore multiple European cities with your closest friends and create lifelong memories.",
          image: groupTravelImages[1],
          groupSize: "6-12 people",
          price: "Rs.20,500",
          duration: "10 days",
          rating: 4.9
        },
        {
          title: "Corporate Retreat Switzerland",
          description: "Team building in the Swiss Alps with luxury accommodations and professional facilitators.",
          image: groupTravelImages[2],
          groupSize: "10-30 people",
          price: "Rs.30,500",
          duration: "5 days",
          rating: 4.7
        }
      ].map((trip, index) => (
        <FloatingCard key={trip.title} delay={index * 0.1} imageUrl={trip.image} imageAlt={trip.title}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-800">{trip.title}</h3>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold text-gray-600">{trip.rating}</span>
              </div>
            </div>
            <p className="text-gray-600 mb-4 leading-relaxed">{trip.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Group Size</span>
                <span className="font-semibold text-gray-800">{trip.groupSize}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Duration</span>
                <span className="font-semibold text-gray-800">{trip.duration}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Price per person</span>
                <span className="font-semibold text-purple-600">{trip.price}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
            >
              Plan Group Trip
            </motion.button>
          </div>
        </FloatingCard>
      ))}
    </div>
  </PageLayout>
);

export const SoloJourneys: React.FC = () => (
  <PageLayout
    title="Solo Journeys"
    description="Embrace the freedom of independent travel while enjoying the safety and community of like-minded solo adventurers. Discover yourself while discovering the world."
    icon={<User className="w-12 h-12 text-white" />}
    background="from-cyan-100 via-blue-100 to-teal-100"
  >
    {/* Enhanced content for SoloJourneys with images */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          title: "Japan Cultural Immersion",
          description: "Perfect for solo travelers seeking cultural depth and safe, organized experiences.",
          image: soloTravelImages[0],
          duration: "12 days",
          price: "Rs.20,800",
          group: "Solo-friendly",
          rating: 4.9
        },
        {
          title: "Costa Rica Adventure",
          description: "Thrilling adventures in a safe environment with other solo travelers.",
          image: soloTravelImages[1],
          duration: "8 days",
          price: "Rs.40,500",
          group: "Small groups",
          rating: 4.7
        },
        {
          title: "Italy Food & Wine Tour",
          description: "Culinary journey through Italy's best regions with fellow food enthusiasts.",
          image: soloTravelImages[2],
          duration: "10 days",
          price: "Rs.60,500",
          group: "Solo travelers",
          rating: 4.8
        }
      ].map((trip, index) => (
        <FloatingCard key={trip.title} delay={index * 0.1} imageUrl={trip.image} imageAlt={trip.title}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-800">{trip.title}</h3>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold text-gray-600">{trip.rating}</span>
              </div>
            </div>
            <p className="text-gray-600 mb-4 leading-relaxed">{trip.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Duration</span>
                <span className="font-semibold text-gray-800">{trip.duration}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Group Type</span>
                <span className="font-semibold text-gray-800">{trip.group}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Price</span>
                <span className="font-semibold text-purple-600">{trip.price}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300"
            >
              Start Solo Journey
            </motion.button>
          </div>
        </FloatingCard>
      ))}
    </div>
  </PageLayout>
);

export const FeaturedDestinations: React.FC = () => (
  <PageLayout
    title="Featured Destinations"
    description="Discover our handpicked selection of the world's most extraordinary places. From hidden gems to iconic landmarks, find your perfect escape."
    icon={<MapPin className="w-12 h-12 text-white" />}
    background="from-red-100 via-orange-100 to-yellow-100"
  >
    {/* Enhanced content for FeaturedDestinations */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        {
          name: "Santorini, Greece",
          description: "Experience stunning sunsets, white-washed buildings, and crystal-clear waters in this iconic Aegean paradise.",
          image: destinationImages[0],
          season: "Best: Apr-Oct",
          price: "From Rs.120,000",
          highlights: ["Sunset Views", "Wine Tasting", "Volcanic Beaches", "Luxury Cave Hotels"],
          rating: 4.9
        },
        {
          name: "Kyoto, Japan",
          description: "Immerse yourself in ancient traditions, beautiful temples, and seasonal cherry blossoms in Japan's cultural heart.",
          image: destinationImages[1],
          season: "Best: Mar-May, Sep-Nov",
          price: "From Rs.130,000",
          highlights: ["Temple Tours", "Tea Ceremonies", "Geisha Districts", "Bamboo Forests"],
          rating: 4.8
        },
        {
          name: "Swiss Alps",
          description: "Discover majestic mountains, pristine lakes, and charming villages in Europe's most breathtaking alpine scenery.",
          image: destinationImages[2],
          season: "Year-round",
          price: "From Rs.150,000",
          highlights: ["Mountain Railways", "Ski Resorts", "Lakeside Towns", "Hiking Trails"],
          rating: 4.9
        },
        {
          name: "Bali, Indonesia",
          description: "Find your paradise with tropical beaches, rich culture, and spiritual retreats in the Island of the Gods.",
          image: destinationImages[3],
          season: "Best: Apr-Oct",
          price: "From Rs.110,000",
          highlights: ["Rice Terraces", "Beach Clubs", "Temple Visits", "Yoga Retreats"],
          rating: 4.7
        },
        {
          name: "Amalfi Coast, Italy",
          description: "Explore dramatic coastline, colorful villages, and delicious cuisine along Italy's most stunning shoreline.",
          image: destinationImages[4],
          season: "Best: May-Sep",
          price: "From Rs.100,000",
          highlights: ["Coastal Drives", "Lemon Groves", "Seafood Cuisine", "Boat Tours"],
          rating: 4.8
        },
        {
          name: "New Zealand",
          description: "Adventure awaits in the land of dramatic landscapes, from fjords to volcanoes and everything in between.",
          image: destinationImages[5],
          season: "Best: Dec-Mar",
          price: "From Rs.200,000",
          highlights: ["Fiordland Cruises", "Adventure Sports", "Maori Culture", "Wine Regions"],
          rating: 4.9
        }
      ].map((destination, index) => (
        <FloatingCard key={destination.name} delay={index * 0.1} imageUrl={destination.image} imageAlt={destination.name}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-bold text-gray-800">{destination.name}</h3>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-sm font-semibold text-gray-600">{destination.rating}</span>
              </div>
            </div>
            <p className="text-gray-600 mb-4 leading-relaxed">{destination.description}</p>
            
            <div className="flex items-center justify-between text-sm mb-4">
              <span className="text-purple-600 font-semibold">{destination.season}</span>
              <span className="font-semibold text-gray-800">{destination.price}</span>
            </div>

            <div className="space-y-2 mb-4">
              {destination.highlights.slice(0, 2).map((highlight, highlightIndex) => (
                <div key={highlightIndex} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span className="text-sm text-gray-600">{highlight}</span>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-blue-600 transition-all duration-300"
            >
              Explore Destination
            </motion.button>
          </div>
        </FloatingCard>
      ))}
    </div>
  </PageLayout>
);

export default {
  AdventureTrips,
  LuxuryGetaways,
  GroupTravel,
  SoloJourneys,
  FeaturedDestinations
};