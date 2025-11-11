import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MapPin, Calendar, Users, ArrowRight, Clock, Crown, Loader, Search, Filter } from 'lucide-react';
import { apiService } from '../services/api';

interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  description?: string;
  budget?: number;
  image?: string;
  members: any[];
  activities: any[];
  expenses: any[];
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED';
  createdBy?: string;
}

const Trips: React.FC = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UPCOMING' | 'ONGOING' | 'COMPLETED'>('ALL');
  const { user } = useAuth();
  const navigate = useNavigate();

  const getTripImage = (destination: string): string => {
    const images: { [key: string]: string } = {
      'Paris': 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Tokyo': 'https://images.unsplash.com/photo-1540959733332-7d6a7f97b7b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'New York': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'London': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Bali': 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Italy': 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Spain': 'https://images.unsplash.com/photo-1543785734-4b6e564642f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Thailand': 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'Jaisalmer': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/7a/20/74/desert-safari-with-quad.jpg?w=700&h=-1&s=1',
      'Rajasthan': 'https://images.unsplash.com/photo-1588410160981-64c016b49b9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      '4Dham': 'https://images.unsplash.com/photo-1712733900711-d0b929d0d7cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=677',
    };
    
    const matchedKey = Object.keys(images).find(key => 
      destination.toLowerCase().includes(key.toLowerCase())
    );
    
    return matchedKey ? images[matchedKey] : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
  };

  const getTripStatus = (startDate: string, endDate: string): 'UPCOMING' | 'ONGOING' | 'COMPLETED' => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) return 'UPCOMING';
    if (now > end) return 'COMPLETED';
    return 'ONGOING';
  };

  const calculateDaysLeft = (startDate: string) => {
    const start = new Date(startDate);
    const today = new Date();
    const diffTime = start.getTime() - today.getTime();
    const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return daysLeft > 0 ? daysLeft : 0;
  };

  const calculateTripProgress = (trip: Trip) => {
    let progress = 0;
    if (trip.activities?.length > 0) progress += 40;
    if (trip.expenses?.length > 0) progress += 30;
    if (trip.members?.length > 1) progress += 30;
    return Math.min(progress, 100);
  };

  const fetchTrips = async () => {
    if (!user) return;
    
    try {
      setError('');
      console.log('🔄 Fetching trips for user:', user.id);
      
      const response = await apiService.getTrips();
      console.log('📦 Full API response:', response);
      
      // Handle different response formats
      let tripsData = response;
      
      if (response.trips) {
        tripsData = response.trips;
      } else if (response.data) {
        tripsData = response.data;
      }

      // Ensure it's an array
      if (!Array.isArray(tripsData)) {
        console.error('❌ Expected array but got:', typeof tripsData, tripsData);
        tripsData = [];
      }

      console.log('📋 Processed trips data:', tripsData);

      // Transform trips with proper status and images
      const transformedTrips = tripsData.map((trip: any) => ({
        ...trip,
        status: getTripStatus(trip.startDate, trip.endDate),
        image: trip.image || getTripImage(trip.destination),
        members: trip.members || [],
        activities: trip.activities || [],
        expenses: trip.expenses || []
      }));

      console.log('✅ Final transformed trips:', transformedTrips);
      setTrips(transformedTrips);
    } catch (error: any) {
      console.error('❌ Failed to fetch trips:', error);
      setError(error.message || 'Failed to load trips');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, [user]);

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || trip.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'UPCOMING': return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'ONGOING': return 'bg-green-100 text-green-800 border border-green-200';
      case 'COMPLETED': return 'bg-gray-100 text-gray-800 border border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <Loader className="w-16 h-16 animate-spin text-blue-500 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">Loading your adventures...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">My Trips</h1>
              <p className="text-gray-600 text-lg">
                {trips.length > 0 
                  ? `You have ${trips.length} amazing trip${trips.length !== 1 ? 's' : ''} planned`
                  : 'Start planning your next adventure'
                }
              </p>
            </div>
            
            <Link
              to="/trips/new"
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg flex items-center gap-2 font-semibold w-fit"
            >
              <Plus size={20} />
              Create New Trip
            </Link>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search trips by name or destination..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            {/* Status Filter */}
            <div className="flex gap-2">
              {(['ALL', 'UPCOMING', 'ONGOING', 'COMPLETED'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                    statusFilter === status
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status === 'ALL' ? 'All' : status.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-3">
                <span className="text-white text-sm">!</span>
              </div>
              <p className="text-red-700">{error}</p>
            </div>
            <button
              onClick={fetchTrips}
              className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Trips Grid */}
        <AnimatePresence>
          {filteredTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTrips.map((trip, index) => (
                <motion.div
                  key={trip.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer border border-gray-100"
                  onClick={() => navigate(`/trips/${trip.id}`)}
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={trip.image}
                      alt={trip.destination}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                        {getStatusIcon(trip.status)} {trip.status.toLowerCase()}
                      </span>
                    </div>
                    
                    {/* Info Badges */}
                    <div className="absolute top-3 right-3 flex flex-col gap-1">
                      <div className="bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                        {calculateDaysLeft(trip.startDate)}d left
                      </div>
                      <div className="bg-black/70 text-white px-3 py-1 rounded-full text-xs">
                        {trip.members.length} 👥
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-900 text-lg">{trip.name}</h3>
                      {trip.budget && (
                        <span className="text-sm font-semibold text-green-600">
                          ${trip.budget.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-3 flex items-center gap-2">
                      <MapPin size={14} />
                      {trip.destination} • {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                    </p>
                    
                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Trip Progress</span>
                        <span className="font-semibold text-gray-900">{calculateTripProgress(trip)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div 
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${calculateTripProgress(trip)}%` }}
                          transition={{ duration: 1, delay: index * 0.2 }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>{trip.activities.length} activities</span>
                        <span>{trip.expenses.length} expenses</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                        View Details
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white rounded-2xl shadow-lg border-2 border-dashed border-gray-200"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {searchTerm || statusFilter !== 'ALL' ? 'No trips found' : 'No trips yet'}
              </h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                {searchTerm || statusFilter !== 'ALL' 
                  ? 'Try adjusting your search or filters to find what you\'re looking for.'
                  : 'Start planning your first adventure and create unforgettable memories!'
                }
              </p>
              <Link 
                to="/trips/new"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 shadow-lg inline-block"
              >
                Create Your First Trip
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Trips;