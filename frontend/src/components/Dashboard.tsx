import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Calendar, 
  Users, 
  DollarSign, 
  MapPin, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  Activity,
  Sparkles,
  Crown,
  Gem,
  Plane,
  Hotel,
  Utensils,
  Menu,
  X
} from 'lucide-react';
import '../index.css';

interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  dates: string;
  description?: string;
  budget?: number;
  image?: string;
  members: any[];
  activities: any[];
  expenses: any[];
  progress: number;
  daysLeft: number;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
  luxuryLevel?: number;
}

interface QuickStats {
  activeTrips: number;
  travelBuddies: number;
  activities: number;
  totalBudget: number;
  upcomingActivities: number;
}

const Dashboard: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [userTrips, setUserTrips] = useState<Trip[]>([]);
  const [upcomingActivities, setUpcomingActivities] = useState<any[]>([]);
  const [quickStats, setQuickStats] = useState<QuickStats>({
    activeTrips: 0,
    travelBuddies: 0,
    activities: 0,
    totalBudget: 0,
    upcomingActivities: 0
  });
  const [isLoadingTrips, setIsLoadingTrips] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout, isLoading } = useAuth();
  const navigate = useNavigate();

  const luxuryFeatures = [
    {
      icon: <Gem className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Premium Destinations',
      description: 'Curated luxury locations and exclusive experiences',
      color: 'from-teal-400 to-emerald-400',
      gradient: 'bg-gradient-to-r from-teal-400 to-emerald-400'
    },
    {
      icon: <Crown className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'VIP Treatment',
      description: 'Priority bookings and premium service coordination',
      color: 'from-violet-400 to-purple-400',
      gradient: 'bg-gradient-to-r from-violet-400 to-purple-400'
    },
    {
      icon: <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />,
      title: 'Luxury Analytics',
      description: 'Smart insights for optimizing your premium travel',
      color: 'from-sky-400 to-blue-400',
      gradient: 'bg-gradient-to-r from-sky-400 to-blue-400'
    }
  ];

  useEffect(() => {
    setIsVisible(true);
    if (user) {
      fetchUserData();
    }
  }, [user]);

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchUserData = async () => {
    try {
      setIsLoadingTrips(true);
      
      const tripsResponse = await apiService.getTrips();
      const trips = tripsResponse.trips || tripsResponse.data || tripsResponse;
      
      if (!Array.isArray(trips)) {
        console.error('Unexpected trips response format:', tripsResponse);
        setUserTrips([]);
        setUpcomingActivities([]);
        return;
      }

      const tripsWithActivities = await Promise.all(
        trips.map(async (trip: any) => {
          try {
            const activitiesResponse = await apiService.getTripActivities(trip.id);
            const activities = activitiesResponse.activities || activitiesResponse.data || activitiesResponse;
            
            return {
              ...trip,
              activities: Array.isArray(activities) ? activities : [],
              luxuryLevel: Math.floor(Math.random() * 5) + 1
            };
          } catch (error) {
            console.error(`Failed to fetch activities for trip ${trip.id}:`, error);
            return {
              ...trip,
              activities: [],
              luxuryLevel: Math.floor(Math.random() * 5) + 1,
            };
          }
        })
      );

      const transformedTrips = tripsWithActivities.map((trip: any) => {
        const status = getTripStatus(trip.startDate, trip.endDate);
        return {
          id: trip.id,
          name: trip.name,
          destination: trip.destination,
          startDate: trip.startDate,
          endDate: trip.endDate,
          dates: `${new Date(trip.startDate).toLocaleDateString()} - ${new Date(trip.endDate).toLocaleDateString()}`,
          description: trip.description,
          budget: trip.budget,
          image: getLuxuryImage(trip.destination, trip.name),
          members: trip.members || [],
          activities: trip.activities || [],
          expenses: trip.expenses || [],
          progress: calculateTripProgress(trip),
          daysLeft: calculateDaysLeft(trip.startDate),
          status,
          luxuryLevel: trip.luxuryLevel
        };
      });

      setUserTrips(transformedTrips);
      const upcoming = getUpcomingActivities(transformedTrips);
      setUpcomingActivities(upcoming);
      
      setQuickStats({
        activeTrips: trips.length,
        travelBuddies: calculateTotalTravelBuddies(trips),
        activities: calculateTotalActivities(tripsWithActivities),
        totalBudget: calculateTotalBudget(trips),
        upcomingActivities: upcoming.length
      });

    } catch (error) {
      console.error('Failed to fetch user data:', error);
      setUserTrips([]);
      setUpcomingActivities([]);
    } finally {
      setIsLoadingTrips(false);
    }
  };

  const getLuxuryImage = (destination: string, tripName?: string) => {
    const luxuryImages: { [key: string]: string } = {
      'paris': 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'tokyo': 'https://images.unsplash.com/photo-1540959733332-7d6a7f97b7b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'maldives': 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'bali': 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'santorini': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'switzerland': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'london': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'italy': 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
      'jaisalmer': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/7a/20/74/desert-safari-with-quad.jpg?w=700&h=-1&s=1',
      'rajasthan': 'https://images.unsplash.com/photo-1588410160981-64c016b49b9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      '4dham': 'https://images.unsplash.com/photo-1712733900711-d0b929d0d7cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=677',
    };
    
    const searchText = (destination + ' ' + (tripName || '')).toLowerCase();
    
    // Try to find a matching destination with better logic
    const matchedKey = Object.keys(luxuryImages).find(key => {
      const keyLower = key.toLowerCase();
      const destLower = destination.toLowerCase();
      
      // Check if destination contains the key
      if (destLower.includes(keyLower)) {
        return true;
      }
      
      // Check if key contains destination words
      const destWords = destLower.split(/[,\s]+/).filter(word => word.length > 2);
      if (destWords.some(word => keyLower.includes(word))) {
        return true;
      }
      
      // Check if search text contains key
      if (searchText.includes(keyLower)) {
        return true;
      }
      
      return false;
    });
    
    return matchedKey ? luxuryImages[matchedKey] : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80';
  };

  const getTripStatus = (startDate: string, endDate: string): 'UPCOMING' | 'ONGOING' | 'COMPLETED' => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) return 'UPCOMING';
    if (now > end) return 'COMPLETED';
    return 'ONGOING';
  };

  const calculateTripProgress = (trip: any) => {
    let progress = 0;
    if (trip.activities?.length > 0) progress += 40;
    if (trip.expenses?.length > 0) progress += 30;
    if (trip.members?.length > 1) progress += 30;
    return Math.min(progress, 100);
  };

  const calculateDaysLeft = (startDate: string) => {
    const start = new Date(startDate);
    const today = new Date();
    const diffTime = start.getTime() - today.getTime();
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return daysLeft > 0 ? daysLeft : 0;
  };

  const calculateTotalTravelBuddies = (trips: any[]) => {
    const uniqueBuddies = new Set();
    trips.forEach(trip => {
      trip.members?.forEach((member: any) => {
        if (member.user?.id !== user?.id && (member.status === 'ACCEPTED' || member.status === 'active')) {
          uniqueBuddies.add(member.user?.id || member.userId);
        }
      });
    });
    return uniqueBuddies.size;
  };

  const calculateTotalActivities = (trips: any[]) => {
    return trips.reduce((total, trip) => total + (trip.activities?.length || 0), 0);
  };

  const calculateTotalBudget = (trips: any[]) => {
    return trips.reduce((total, trip) => total + (trip.budget || 0), 0);
  };

  const getUpcomingActivities = (trips: Trip[]) => {
    const allActivities: any[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    trips.forEach(trip => {
      if (trip.activities && trip.activities.length > 0) {
        trip.activities.forEach((activity: any) => {
          try {
            let activityDate: Date | null = null;
            const dateFields = ['date', 'startDate', 'startTime', 'createdAt'];
            
            for (const field of dateFields) {
              if (activity[field]) {
                const parsedDate = new Date(activity[field]);
                if (!isNaN(parsedDate.getTime())) {
                  activityDate = parsedDate;
                  break;
                }
              }
            }
            
            if (!activityDate) return;
            
            activityDate.setHours(0, 0, 0, 0);
            
            if (activityDate >= today) {
              let formattedTime = 'All day';
              if (activity.startTime) {
                try {
                  const timeStr = activity.startTime.includes('T') 
                    ? activity.startTime.split('T')[1]?.split('.')[0]
                    : activity.startTime;
                  
                  if (timeStr) {
                    const [hours, minutes] = timeStr.split(':');
                    const hour = parseInt(hours);
                    const ampm = hour >= 12 ? 'PM' : 'AM';
                    const displayHour = hour % 12 || 12;
                    formattedTime = `${displayHour}:${minutes.padStart(2, '0')} ${ampm}`;
                  }
                } catch (timeError) {
                  console.warn('Error parsing time:', activity.startTime);
                }
              }

              const newActivity = {
                id: activity.id || `${trip.id}-${activity.title}-${activity.date}`,
                name: activity.title || activity.name || 'Untitled Activity',
                date: activityDate,
                formattedDate: activityDate.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                }),
                time: formattedTime,
                location: activity.location || trip.destination,
                tripName: trip.name,
                tripId: trip.id,
                category: activity.category || 'General',
                icon: getActivityIcon(activity.category)
              };
              
              allActivities.push(newActivity);
            }
          } catch (error) {
            console.error('Error processing activity:', activity, error);
          }
        });
      }
    });
    
    const sortedActivities = allActivities
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .slice(0, 3);
    
    return sortedActivities;
  };

  const getActivityIcon = (category: string) => {
    switch (category?.toLowerCase()) {
      case 'flight': return <Plane size={16} />;
      case 'hotel': return <Hotel size={16} />;
      case 'dining': return <Utensils size={16} />;
      default: return <Activity size={16} />;
    }
  };

  const handleCreateTrip = () => {
    if (user) {
      navigate('/trips/new');
    } else {
      navigate('/signup');
    }
  };

  const handleTripClick = (tripId: string) => {
    navigate(`/trips/${tripId}`);
  };

  const handleActivityClick = (tripId: string) => {
    navigate(`/trips/${tripId}/activities`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'UPCOMING': return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'ONGOING': return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
      case 'COMPLETED': return 'bg-slate-100 text-slate-600 border border-slate-200';
      default: return 'bg-slate-50 text-slate-600 border border-slate-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'UPCOMING': return '⏳';
      case 'ONGOING': return '✨';
      case 'COMPLETED': return '✅';
      default: return '📁';
    }
  };

  const renderLuxuryStars = (level: number) => {
    return (
      <div className="flex space-x-1">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: i < level ? 1 : 0.3 }}
            transition={{ delay: i * 0.1 }}
            className={`w-2 h-2 rounded-full ${i < level ? 'bg-teal-400' : 'bg-slate-300'}`}
          />
        ))}
      </div>
    );
  };

  // Loading state
  if (isLoading || (user && isLoadingTrips)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-20">
        <div className="text-center">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="w-16 h-16 border-4 border-teal-400 border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-slate-600">Loading your adventures...</p>
        </div>
      </div>
    );
  }

  // User is authenticated - Show personalized dashboard
  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-20">
        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: "spring", damping: 30 }}
                className="fixed top-0 right-0 w-80 h-full bg-white z-50 lg:hidden shadow-2xl p-6 overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold text-slate-800">Quick Actions</h2>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
                <div className="space-y-4">
                  <button
                    onClick={() => { navigate('/trips/new'); setIsMobileMenuOpen(false); }}
                    className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2"
                  >
                    <Plus size={20} />
                    New Trip
                  </button>
                  <button
                    onClick={() => { navigate('/trips'); setIsMobileMenuOpen(false); }}
                    className="w-full border border-slate-300 text-slate-700 py-3 rounded-xl font-semibold"
                  >
                    My Trips
                  </button>
                  <button
                    onClick={() => { navigate('/activities'); setIsMobileMenuOpen(false); }}
                    className="w-full border border-slate-300 text-slate-700 py-3 rounded-xl font-semibold"
                  >
                    Activities
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Mobile Header */}
        <div className="lg:hidden fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-sm z-30 border-b border-slate-200 px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-lg font-bold text-slate-800 truncate">
              Welcome, {user.name.split(' ')[0]}
            </h1>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-20 left-10 w-3 h-3 bg-teal-200 rounded-full opacity-40"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-40 right-20 w-4 h-4 bg-blue-200 rounded-full opacity-40"
          />
        </div>

        {/* Personalized Dashboard */}
        <main className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 lg:py-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 lg:mb-8"
          >
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4">
              <div className="flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-3 lg:px-4 py-1 lg:py-2 rounded-full mb-3 lg:mb-4 shadow-lg text-xs lg:text-sm"
                >
                  <Crown size={14} className="lg:w-4 lg:h-4" />
                  <span className="font-semibold">PREMIUM MEMBER</span>
                </motion.div>
                <h1 className="text-2xl lg:text-4xl font-bold text-slate-800 mb-2">
                  Welcome back,{' '}
                  <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                    {user.name}
                  </span>
                </h1>
                <p className="text-slate-600 text-base lg:text-lg">Ready to continue planning your next adventure?</p>
              </div>
              <div className="lg:hidden">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/trips/new')}
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
                >
                  <Plus size={16} />
                  New Trip
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats - Responsive Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 mb-6 lg:mb-8"
          >
            {[
              { 
                icon: MapPin, 
                value: quickStats.activeTrips, 
                label: 'Active Trips', 
                color: 'text-teal-600',
              },
              { 
                icon: Users, 
                value: quickStats.travelBuddies, 
                label: 'Travel Companions', 
                color: 'text-emerald-600',
              },
              { 
                icon: Activity, 
                value: quickStats.activities, 
                label: 'Experiences', 
                color: 'text-violet-600',
              },
              { 
                icon: DollarSign, 
                value: `${quickStats.totalBudget > 1000 ? `${(quickStats.totalBudget/1000).toFixed(0)}k` : quickStats.totalBudget.toLocaleString()}`, 
                label: 'Total Budget', 
                color: 'text-amber-600',
              },
              { 
                icon: Calendar, 
                value: quickStats.upcomingActivities, 
                label: 'Upcoming', 
                color: 'text-blue-600',
              }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  y: -2,
                }}
                className="bg-white border border-slate-200 rounded-xl lg:rounded-2xl p-3 lg:p-4 transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`text-lg lg:text-2xl font-bold ${stat.color} mb-1`}>
                      {stat.value}
                    </div>
                    <div className="text-slate-600 text-xs lg:text-sm">{stat.label}</div>
                  </div>
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`p-1 lg:p-2 rounded-lg bg-opacity-10 ${stat.color.replace('text', 'bg')}`}
                  >
                    <stat.icon size={16} className={`${stat.color} lg:w-5 lg:h-5`} />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Your Luxury Trips Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4 lg:mb-6">
                <h2 className="text-xl lg:text-2xl font-bold text-slate-800 flex items-center gap-2 lg:gap-3">
                  <Crown className="text-teal-500 w-5 h-5 lg:w-6 lg:h-6" />
                  Your Luxury Trips
                </h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/trips/new')}
                  className="hidden lg:flex bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-4 lg:px-6 py-2 lg:py-3 rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all duration-300 shadow-lg items-center gap-2 font-semibold text-sm lg:text-base"
                >
                  <Plus size={18} />
                  New Luxury Trip
                </motion.button>
              </div>
              <div className="space-y-3 lg:space-y-4">
                <AnimatePresence>
                  {userTrips.length > 0 ? (
                    userTrips.map((trip, index) => (
                      <motion.div
                        key={trip.id}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                        transition={{ 
                          delay: index * 0.1,
                          type: "spring",
                          stiffness: 100
                        }}
                        whileHover={{ y: -2 }}
                        className="group cursor-pointer"
                        onClick={() => handleTripClick(trip.id)}
                      >
                        {/* Luxury Card */}
                        <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-slate-200 hover:border-teal-200">
                          <div className="h-32 lg:h-40 overflow-hidden relative">
                            <motion.img
                              src={trip.image}
                              alt={trip.destination}
                              className="w-full h-full object-cover"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.5 }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                            
                            {/* Luxury Level */}
                            <div className="absolute top-2 lg:top-3 left-2 lg:left-3">
                              <div className="flex items-center gap-1 lg:gap-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs">
                                {renderLuxuryStars(trip.luxuryLevel || 1)}
                                <span className="text-teal-700 font-semibold hidden sm:inline">
                                  {trip.luxuryLevel}★ Luxury
                                </span>
                                <span className="text-teal-700 font-semibold sm:hidden">
                                  {trip.luxuryLevel}★
                                </span>
                              </div>
                            </div>
                            
                            {/* Status Badge */}
                            <div className="absolute top-2 lg:top-3 right-2 lg:right-3">
                              <span className={`px-2 lg:px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${getStatusColor(trip.status)}`}>
                                {getStatusIcon(trip.status)} <span className="hidden sm:inline">{trip.status.toLowerCase()}</span>
                              </span>
                            </div>
                            
                            {/* Info Overlay */}
                            <div className="absolute bottom-2 lg:bottom-3 left-2 lg:left-3 right-2 lg:right-3">
                              <div className="flex justify-between items-end">
                                <div className="flex-1 min-w-0">
                                  <h3 className="text-sm lg:text-lg font-bold text-white mb-1 drop-shadow-lg truncate">{trip.name}</h3>
                                  <p className="text-white text-xs lg:text-sm flex items-center gap-1 drop-shadow-lg truncate">
                                    <MapPin size={10} className="lg:w-3 lg:h-3 flex-shrink-0" />
                                    {trip.destination}
                                  </p>
                                </div>
                                <div className="text-right flex-shrink-0 ml-2">
                                  <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-teal-700 text-xs font-semibold mb-1">
                                    {trip.daysLeft}d left
                                  </div>
                                  {trip.budget && (
                                    <div className="text-white font-bold text-xs lg:text-sm drop-shadow-lg">
                                      ${trip.budget > 1000 ? `${(trip.budget/1000).toFixed(0)}k` : trip.budget.toLocaleString()}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-3 lg:p-4">
                            {/* Progress Bar */}
                            <div className="mb-2 lg:mb-3">
                              <div className="flex justify-between text-xs lg:text-sm mb-1">
                                <span className="text-slate-600">Trip Progress</span>
                                <span className="font-semibold text-teal-600">{trip.progress}%</span>
                              </div>
                              <div className="w-full bg-slate-200 rounded-full h-1.5 lg:h-2">
                                <motion.div 
                                  className="bg-gradient-to-r from-teal-400 to-emerald-400 h-1.5 lg:h-2 rounded-full relative"
                                  initial={{ width: 0 }}
                                  animate={{ width: `${trip.progress}%` }}
                                  transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                                />
                              </div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2 lg:gap-3 text-slate-500 text-xs">
                                <span>{trip.activities.length} exp</span>
                                <span>{trip.expenses.length} expns</span>
                                <span>{trip.members.length} comp</span>
                              </div>
                              <motion.button 
                                whileHover={{ x: 3 }}
                                className="text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 text-xs lg:text-sm"
                              >
                                Explore
                                <ArrowRight size={12} className="lg:w-3.5 lg:h-3.5" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8 lg:py-12 bg-white rounded-xl lg:rounded-2xl shadow-lg border-2 border-dashed border-slate-300 hover:border-teal-300 transition-all duration-500"
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.05, 1]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity 
                        }}
                        className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-200"
                      >
                        <Crown size={24} className="lg:w-8 lg:h-8 text-teal-500" />
                      </motion.div>
                      <h3 className="text-lg lg:text-xl font-bold text-slate-800 mb-2">No luxury trips yet</h3>
                      <p className="text-slate-600 mb-4 lg:mb-6 max-w-md mx-auto text-sm lg:text-base px-4">
                        Begin your journey of exclusive experiences and premium destinations
                      </p>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/trips/new')}
                        className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 lg:px-8 py-2 lg:py-3 rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all duration-300 shadow-lg font-semibold text-sm lg:text-base"
                      >
                        Create First Luxury Trip
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Right Column */}
            <div className="space-y-4 lg:space-y-6">
              {/* Upcoming Luxury Experiences */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-xl lg:rounded-2xl p-4 lg:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200"
              >
                <div className="flex justify-between items-center mb-3 lg:mb-4">
                  <h3 className="text-lg lg:text-xl font-bold text-slate-800 flex items-center gap-2">
                    <Calendar className="text-teal-500 w-4 h-4 lg:w-5 lg:h-5" />
                    Upcoming Experiences
                  </h3>
                  {upcomingActivities.length > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-teal-600 font-medium bg-teal-50 px-2 lg:px-3 py-1 rounded-full border border-teal-200 text-xs lg:text-sm"
                    >
                      {upcomingActivities.length} upcoming
                    </motion.span>
                  )}
                </div>
                <div className="space-y-2 lg:space-y-3">
                  {upcomingActivities.length > 0 ? (
                    upcomingActivities.map((activity, index) => (
                      <motion.div
                        key={activity.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 3 }}
                        className="flex items-start gap-2 lg:gap-3 p-2 lg:p-3 rounded-lg lg:rounded-xl transition-all duration-300 cursor-pointer bg-slate-50 hover:bg-teal-50 border border-transparent hover:border-teal-200 group"
                        onClick={() => handleActivityClick(activity.tripId)}
                      >
                        <motion.div 
                          whileHover={{ rotate: 360 }}
                          className="w-8 h-8 lg:w-10 lg:h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0 border border-teal-200 group-hover:border-teal-300"
                        >
                          <div className="text-teal-600">
                            {activity.icon}
                          </div>
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-slate-800 text-sm lg:text-base truncate">{activity.name}</div>
                          <div className="text-slate-600 text-xs lg:text-sm flex items-center gap-1 lg:gap-2 mt-1 flex-wrap">
                            <span>{activity.formattedDate}</span>
                            {activity.time !== 'All day' && (
                              <>
                                <span>•</span>
                                <span>{activity.time}</span>
                              </>
                            )}
                          </div>
                          <div className="text-slate-500 text-xs flex items-center gap-1 lg:gap-2 mt-1 flex-wrap">
                            <MapPin size={10} className="lg:w-3 lg:h-3 flex-shrink-0" />
                            <span className="truncate">{activity.location}</span>
                            <span>•</span>
                            <span className="text-teal-600 truncate">{activity.tripName}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-6 lg:py-8 text-slate-500"
                    >
                      <div className="w-12 h-12 lg:w-16 lg:h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3 border border-teal-200">
                        <Calendar size={20} className="lg:w-6 lg:h-6 text-teal-500" />
                      </div>
                      <p className="text-slate-600 mb-2 text-sm lg:text-base">No upcoming experiences</p>
                      <p className="text-slate-400 text-xs lg:text-sm mb-4">Your luxury activities will appear here</p>
                      <button 
                        onClick={() => navigate('/trips')}
                        className="bg-teal-500 text-white px-3 lg:px-4 py-1.5 lg:py-2 rounded-lg hover:bg-teal-600 transition-colors text-xs lg:text-sm"
                      >
                        Add Experiences
                      </button>
                    </motion.div>
                  )}
                </div>
              </motion.div>

              {/* Premium Quick Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gradient-to-br from-teal-500 to-emerald-500 rounded-xl lg:rounded-2xl p-4 lg:p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
              >
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-20 h-20 lg:w-32 lg:h-32 bg-white rounded-full blur-xl lg:blur-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 lg:w-24 lg:h-24 bg-cyan-200 rounded-full blur-xl lg:blur-2xl"></div>
                </div>
                
                <h3 className="text-lg lg:text-xl font-bold mb-3 lg:mb-4 flex items-center gap-2 relative z-10">
                  <Sparkles className="text-amber-200 w-4 h-4 lg:w-5 lg:h-5" />
                  Premium Actions
                </h3>
                <div className="grid grid-cols-2 gap-2 lg:gap-3 relative z-10">
                  {[
                    { icon: '✨', label: 'New Trip', action: () => navigate('/trips/new') },
                    { icon: '👑', label: 'Invite', action: () => userTrips.length > 0 ? navigate(`/trips/${userTrips[0].id}/invite`) : navigate('/trips/new') },
                    { icon: '💎', label: 'Expenses', action: () => userTrips.length > 0 ? navigate(`/trips/${userTrips[0].id}/expenses`) : navigate('/trips/new') },
                    { icon: '🎯', label: 'Experiences', action: () => userTrips.length > 0 ? navigate(`/trips/${userTrips[0].id}/activities`) : navigate('/trips/new') }
                  ].map((action, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ 
                        scale: 1.05,
                        y: -2
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={action.action}
                      className="bg-white/20 backdrop-blur-sm rounded-lg lg:rounded-xl p-2 lg:p-3 hover:bg-white/30 transition-all duration-300 border border-white/20 hover:border-white/40 group text-xs lg:text-sm"
                    >
                      <div className="text-lg lg:text-xl mb-1 group-hover:scale-110 transition-transform duration-300">
                        {action.icon}
                      </div>
                      <div className="text-white font-medium truncate">{action.label}</div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        {/* Luxury Floating Action Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="fixed bottom-4 right-4 lg:bottom-6 lg:right-6 z-30"
        >
          <motion.button
            whileHover={{ 
              scale: 1.1,
              rotate: 90,
            }}
            whileTap={{ scale: 0.9 }}
            onClick={handleCreateTrip}
            className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-xl lg:rounded-2xl flex items-center justify-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
          >
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            <Plus size={20} className="lg:w-6 lg:h-6 relative z-10" />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  // User is not authenticated - Show soothing landing page
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-20">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(94, 234, 212, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 40% 80%, rgba(45, 212, 191, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(94, 234, 212, 0.1) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0"
        />
      </div>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        {/* Hero Section */}
        <div className="text-center mb-8 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 px-3 lg:px-4 py-1 lg:py-2 rounded-full mb-6 lg:mb-8 text-xs lg:text-sm"
          >
            <Crown className="text-teal-500 w-3 h-3 lg:w-4 lg:h-4" />
            <span className="text-teal-700 font-semibold">PREMIUM TRAVEL EXPERIENCE</span>
          </motion.div>

          <motion.h1 
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 lg:mb-6 px-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Luxury Travel
            </span>
            <br />
            <span className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Reimagined
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-6 lg:mb-8 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Experience travel planning elevated to an art form. Collaborate seamlessly with your companions while enjoying premium features designed for the discerning traveler.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3 justify-center px-4"
          >
            <Link 
              to="/signup"
              className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 lg:px-8 py-3 rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-sm lg:text-base"
            >
              Begin Your Journey
            </Link>
            <Link 
              to="/about"
              className="border border-slate-300 text-slate-700 px-6 lg:px-8 py-3 rounded-xl hover:bg-white transition-all duration-300 font-semibold text-sm lg:text-base"
            >
              Discover More
            </Link>
          </motion.div>
        </div>

        {/* Luxury Demo Trips */}
        <div className="grid md:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto mb-8 lg:mb-16 px-4">
          {[
            {
              image: "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
              title: "Paris Luxury Getaway",
              location: "Paris, France",
              dates: "Aug 15-22, 2024",
              price: "$12,500",
              luxuryLevel: 5
            },
            {
              image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
              title: "Dubai Premium Experience",
              location: "Dubai, UAE",
              dates: "Dec 10-20, 2024",
              price: "$18,200",
              luxuryLevel: 5
            }
          ].map((trip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-slate-200 group"
            >
              <div className="h-40 lg:h-48 overflow-hidden relative">
                <motion.img
                  src={trip.image}
                  alt={trip.location}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Luxury Badge */}
                <div className="absolute top-2 lg:top-3 left-2 lg:left-3">
                  <div className="flex items-center gap-1 lg:gap-2 bg-white/90 px-2 lg:px-3 py-1 rounded-full text-xs">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < trip.luxuryLevel ? 'bg-teal-400' : 'bg-slate-300'}`} />
                    ))}
                    <span className="text-teal-700 font-semibold ml-1 hidden sm:inline">
                      {trip.luxuryLevel}★ Luxury
                    </span>
                    <span className="text-teal-700 font-semibold ml-1 sm:hidden">
                      {trip.luxuryLevel}★
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-2 lg:bottom-3 left-2 lg:left-3 right-2 lg:right-3">
                  <h3 className="text-sm lg:text-lg font-bold text-white mb-1 drop-shadow-lg truncate">{trip.title}</h3>
                  <div className="flex justify-between items-end">
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs lg:text-sm truncate">{trip.location}</p>
                      <p className="text-white/80 text-xs truncate">{trip.dates}</p>
                    </div>
                    <div className="text-amber-300 font-bold text-sm lg:text-base flex-shrink-0 ml-2">
                      {trip.price}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Luxury Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="max-w-6xl mx-auto px-4"
        >
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-800 mb-3 lg:mb-4">Exclusive Premium Features</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm lg:text-base">
              Designed for those who expect nothing but the best in their travel experiences
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
            {luxuryFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.2 }}
                whileHover={{ y: -3 }}
                className="text-center p-4 lg:p-6 bg-white rounded-xl lg:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-slate-200 group"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  className={`w-12 h-12 lg:w-16 lg:h-16 ${feature.gradient} rounded-xl lg:rounded-2xl flex items-center justify-center mx-auto mb-3 lg:mb-4 group-hover:shadow-lg transition-all duration-500`}
                >
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </motion.div>
                <h3 className="text-base lg:text-lg font-semibold text-slate-800 mb-2 lg:mb-3">{feature.title}</h3>
                <p className="text-slate-600 text-xs lg:text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;