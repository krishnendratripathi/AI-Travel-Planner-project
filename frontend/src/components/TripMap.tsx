import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { apiService } from '../services/api';
import { Loader, MapPin, Navigation, Calendar, ExternalLink } from 'lucide-react';

interface Activity {
  id: string;
  title: string;
  location?: string;
  latitude?: number;
  longitude?: number;
  date: string;
  startTime?: string;
  endTime?: string;
}

interface Trip {
  id: string;
  name: string;
  destination: string;
  activities?: Activity[];
}

const TripMap: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const { user } = useAuth();

  const fetchTripData = async () => {
    if (!tripId || !user) return;
    
    try {
      setError('');
      
      // Fetch trip details
      const tripData = await apiService.getTrip(tripId);
      setTrip(tripData);
      
      // Fetch activities
      let activitiesData: Activity[] = [];
      try {
        const activitiesResponse = await apiService.getTripActivities(tripId);
        activitiesData = Array.isArray(activitiesResponse) 
          ? activitiesResponse 
          : activitiesResponse?.activities || activitiesResponse?.data || [];
      } catch (activityError) {
        console.warn('Could not fetch activities:', activityError);
        activitiesData = [];
      }
      
      setActivities(Array.isArray(activitiesData) ? activitiesData : []);
      
    } catch (error: any) {
      console.error('Failed to fetch trip data:', error);
      setError(error.message || 'Failed to load trip map');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTripData();
  }, [tripId, user]);

  const hasCoordinates = (activity: Activity): boolean => {
    return !!(activity.latitude && activity.longitude);
  };

  const getActivitiesWithCoordinates = (): Activity[] => {
    if (!activities || !Array.isArray(activities)) return [];
    return activities.filter(hasCoordinates);
  };

  // ✅ FIXED
  const generateStaticMapUrl = (): string => {
    const activitiesWithCoords = getActivitiesWithCoordinates();
    
    if (activitiesWithCoords.length === 0) {
      return `https://maps.googleapis.com/maps/api/staticmap?center=0,0&zoom=1&size=600x400&scale=2`;
    }

    const markers = activitiesWithCoords
      .map((activity, index) =>
        `color:blue|label:${index + 1}|${activity.latitude},${activity.longitude}`
      )
      .join("&markers=");

    const centerLat =
      activitiesWithCoords.reduce((sum, act) => sum + act.latitude!, 0) /
      activitiesWithCoords.length;

    const centerLng =
      activitiesWithCoords.reduce((sum, act) => sum + act.longitude!, 0) /
      activitiesWithCoords.length;

    return `https://maps.googleapis.com/maps/api/staticmap?center=${centerLat},${centerLng}&zoom=10&size=600x400&scale=2&markers=${markers}`;
  };

  // ✅ FIXED
  const generateGoogleMapsUrl = (): string => {
    const activitiesWithCoords = getActivitiesWithCoordinates();
    if (activitiesWithCoords.length === 0) 
      return "https://www.google.com/maps";
    
    const coordinates = activitiesWithCoords
      .map(activity => `${activity.latitude},${activity.longitude}`)
      .join("/");

    return `https://www.google.com/maps/dir/${coordinates}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center pt-20">
        <div className="text-center">
          <Loader className="w-16 h-16 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading trip map...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center pt-20">
        <div className="text-center max-w-md mx-4">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-red-200">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚠</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Unable to load map</h3>
            <p className="text-red-600 mb-6">{error}</p>
            <button
              onClick={fetchTripData}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-all duration-300 w-full"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const activitiesWithCoords = getActivitiesWithCoordinates();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {trip?.name || 'Trip Map'}
              </h1>
              <p className="text-gray-600 flex items-center gap-2">
                <MapPin size={18} />
                {trip?.destination || 'Unknown destination'}
              </p>
            </div>

            <div className="text-right">
              <div className="text-sm text-gray-500">Activities</div>
              <div className="text-2xl font-bold text-blue-600">
                {activities.length}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 h-96">
              {activitiesWithCoords.length > 0 ? (
                <div className="h-full flex flex-col">
                  <div className="flex-1 relative rounded-lg overflow-hidden border border-gray-200">
                    ✅
                    <img 
                      src={generateStaticMapUrl()}
                      alt="Trip Map"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span>{activitiesWithCoords.length} locations</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-between items-center">
                    <p className="text-sm text-gray-600">
                      Static map showing {activitiesWithCoords.length} activity locations
                    </p>
                    <a
                      href={generateGoogleMapsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-full flex-col">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <Navigation size={32} className="text-blue-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    No Locations Available
                  </h3>
                  <p className="text-gray-600 text-center mb-4">
                    Add locations with coordinates to see them on the map
                  </p>
                  <a
                    href="https://www.google.com/maps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <ExternalLink size={16} />
                    Open Google Maps
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Activities</span>
                  <span className="font-medium">{activities.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">With Locations</span>
                  <span className="font-medium">{activitiesWithCoords.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Need Coordinates</span>
                  <span className="font-medium">
                    {activities.length - activitiesWithCoords.length}
                  </span>
                </div>
              </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Activities with Locations
              </h3>
              
              {activitiesWithCoords.length > 0 ? (
                <div className="space-y-4">
                  {activitiesWithCoords.map((activity, index) => (
                    <div 
                      key={activity.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-medium">
                            {index + 1}
                          </div>
                          <h4 className="font-medium text-gray-900">{activity.title}</h4>
                        </div>
                        {activity.location && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                            Mapped
                          </span>
                        )}
                      </div>
                      
                      {activity.location && (
                        <p className="text-sm text-gray-600 mb-2 flex items-center gap-1">
                          <MapPin size={14} />
                          {activity.location}
                        </p>
                      )}
                      
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        {activity.date && (
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(activity.date).toLocaleDateString()}
                          </span>
                        )}
                        {activity.startTime && (
                          <span>{activity.startTime}</span>
                        )}
                      </div>
                      
                      {activity.latitude && activity.longitude && (
                        <div className="mt-2 text-xs text-blue-600">
                          Coordinates: {activity.latitude.toFixed(4)}, {activity.longitude.toFixed(4)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <MapPin size={32} className="mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-500 mb-2">No activities with locations</p>
                  <p className="text-sm text-gray-400">
                    Add locations to activities to see them on the map
                  </p>
                </div>
              )}
            </div>

            {/* Tips */}
            <div className="bg-blue-50 rounded-2xl shadow-lg p-6 border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">Map Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• Click "Open in Google Maps" for interactive navigation</li>
                <li>• Add latitude/longitude to activities for precise mapping</li>
                <li>• Numbers on map correspond to activity list</li>
                <li>• Static maps work without API keys</li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TripMap;
