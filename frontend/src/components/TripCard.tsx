import React from 'react';
import { Link } from 'react-router-dom';

interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  description?: string;
  budget?: number;
  image?: string;
  members?: any[];
  progress?: number;
  daysLeft?: number;
  activities?: any[];
}

interface TripCardProps {
  trip: Trip;
}

const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Enhanced default image function with better matching
  const getTripImage = (): string => {
    // If trip has a custom image, use it
    if (trip.image) {
      return trip.image;
    }

    const destinationImages: { [key: string]: string } = {
      'jaisalmer': 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/7a/20/74/desert-safari-with-quad.jpg?w=700&h=-1&s=1',
      'rajasthan': 'https://images.unsplash.com/photo-1588410160981-64c016b49b9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'paris': 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'tokyo': 'https://images.unsplash.com/photo-1540959733332-7d6a7f97b7b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'bali': 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      '4dham': 'https://images.unsplash.com/photo-1712733900711-d0b929d0d7cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=677',
      'new york': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'london': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'maldives': 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'dubai': 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'switzerland': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'italy': 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'greece': 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'spain': 'https://images.unsplash.com/photo-1543785734-4b6e564642f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
      'thailand': 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    };
    
    const searchText = (trip.destination + ' ' + trip.name).toLowerCase();
    
    // Try to find a matching destination
    const matchedKey = Object.keys(destinationImages).find(key => {
      // Check if destination contains the key or key contains destination words
      const keyWords = key.toLowerCase().split(' ');
      const destWords = trip.destination.toLowerCase().split(' ');
      
      return keyWords.some(word => searchText.includes(word)) ||
             destWords.some(word => key.toLowerCase().includes(word));
    });
    
    console.log(`TripCard Image Search:`, {
      destination: trip.destination,
      name: trip.name,
      searchText,
      matchedKey,
      hasCustomImage: !!trip.image
    });
    
    return matchedKey ? destinationImages[matchedKey] : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
  };

  // Better member count calculation
  const getMemberCount = (): number => {
    if (!trip.members) return 0;
    
    if (Array.isArray(trip.members)) {
      return trip.members.filter(member => 
        member.status === 'ACCEPTED' || member.status === 'active' || !member.status
      ).length;
    }
    
    return typeof trip.members === 'number' ? trip.members : 0;
  };

  // Calculate activities count
  const getActivitiesCount = (): number => {
    if (!trip.activities) return 0;
    return Array.isArray(trip.activities) ? trip.activities.length : 0;
  };

  const tripImage = getTripImage();
  const memberCount = getMemberCount();
  const activitiesCount = getActivitiesCount();

  // Debug log to see what's in the trip
  React.useEffect(() => {
    console.log(`TripCard Debug - ${trip.name}:`, {
      destination: trip.destination,
      image: trip.image,
      finalImage: tripImage,
      activities: trip.activities,
      activitiesCount,
      members: trip.members,
      memberCount
    });
  }, [trip]);

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group hover:scale-105 border border-gray-100">
      {/* Image Section */}
      <div className="h-48 overflow-hidden relative">
        <img
          src={tripImage}
          alt={trip.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            // Fallback if image fails to load
            e.currentTarget.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';
          }}
        />
        {/* Overlay with trip info */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Days left badge */}
        {trip.daysLeft && trip.daysLeft > 0 && (
          <div className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
            {trip.daysLeft}d left
          </div>
        )}

        {/* Member count badge */}
        {memberCount > 0 && (
          <div className="absolute top-3 left-3 bg-white/90 text-gray-700 px-2 py-1 rounded-full text-sm backdrop-blur-sm flex items-center gap-1">
            <span>👥</span>
            <span>{memberCount}</span>
          </div>
        )}

        {/* Activities count badge */}
        {activitiesCount > 0 && (
          <div className="absolute top-12 left-3 bg-white/90 text-gray-700 px-2 py-1 rounded-full text-sm backdrop-blur-sm flex items-center gap-1">
            <span>📅</span>
            <span>{activitiesCount}</span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">{trip.name}</h3>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              {trip.destination}
            </p>
          </div>
        </div>

        {/* Dates */}
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-2">
          <span>📅</span>
          <span>{formatDate(trip.startDate)} - {formatDate(trip.endDate)}</span>
        </p>

        {/* Progress Bar */}
        {trip.progress !== undefined && (
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Trip Progress</span>
              <span className="text-gray-900 font-medium">{trip.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${trip.progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Budget */}
        {trip.budget && (
          <p className="text-green-600 font-medium mb-4 text-sm">
            💰 Budget: ${trip.budget.toLocaleString()}
          </p>
        )}

        {/* Description */}
        {trip.description && (
          <p className="text-gray-700 mb-4 line-clamp-2 text-sm">{trip.description}</p>
        )}

        {/* Stats */}
        <div className="flex gap-4 text-xs text-gray-500 mb-4">
          {memberCount > 0 && (
            <span>{memberCount} {memberCount === 1 ? 'member' : 'members'}</span>
          )}
          {activitiesCount > 0 && (
            <span>{activitiesCount} {activitiesCount === 1 ? 'activity' : 'activities'}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4 border-t border-gray-100">
          <Link 
            to={`/trips/${trip.id}`}
            className="flex-1 bg-blue-500 text-white text-center py-2 px-3 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
          >
            View Details
          </Link>
          <Link 
            to={`/trips/${trip.id}/expenses`}
            className="flex-1 bg-green-500 text-white text-center py-2 px-3 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
          >
            Expenses
          </Link>
          <Link 
            to={`/trips/${trip.id}/activities`}
            className="flex-1 bg-purple-500 text-white text-center py-2 px-3 rounded-lg hover:bg-purple-600 transition-colors text-sm font-medium"
          >
            Activities
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TripCard;