import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import locationService from '../services/locationService';
import eventService from '../services/eventService';
import recommendationService from '../services/recommendationService';
import EventCard from '../components/EventCard';
import { MapPin, Sparkles, TrendingUp, Loader } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const {
    currentLocation,
    setCurrentLocation,
    events,
    setEvents,
    recommendedEvents,
    setRecommendedEvents,
    user,
  } = useStore();

  const [loading, setLoading] = useState(true);
  const [locationLoading, setLocationLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const fetchedEvents = await eventService.getEvents();
      setEvents(fetchedEvents);

      if (user) {
        const recommendations = recommendationService.getRecommendations(
          fetchedEvents,
          user.history,
          user.preferences,
          currentLocation
        );
        setRecommendedEvents(recommendations);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const detectLocation = async () => {
    setLocationLoading(true);
    try {
      const location = await locationService.getCurrentLocation();
      setCurrentLocation(location);

      // Update recommendations with location
      if (user) {
        const recommendations = recommendationService.getRecommendations(
          events,
          user.history,
          user.preferences,
          location
        );
        setRecommendedEvents(recommendations);
      }
    } catch (error) {
      alert('Unable to detect location. Please enable location services.');
      console.error(error);
    } finally {
      setLocationLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader className="animate-spin text-primary-600" size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 md:p-8 text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">Welcome to Eventwise!</h2>
        <p className="text-primary-100 mb-4 text-sm md:text-base">
          Discover amazing events in Tamil Nadu tailored just for you
        </p>

        {/* Location Detection */}
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center">
              <MapPin className="mr-2 flex-shrink-0" size={20} />
              <div>
                <p className="text-sm font-semibold">Current Location</p>
                <p className="text-xs text-primary-100">
                  {currentLocation
                    ? `${currentLocation.city}, ${currentLocation.country}`
                    : 'Not detected'}
                </p>
              </div>
            </div>
            <button
              onClick={detectLocation}
              disabled={locationLoading}
              className="w-full sm:w-auto bg-white text-primary-600 px-4 py-2 rounded-lg font-semibold hover:bg-primary-50 transition-colors disabled:opacity-50 text-sm"
            >
              {locationLoading ? 'Detecting...' : 'Detect Location'}
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      {user && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600 mb-1">Events Visited</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800">
                  {user.history.visitedEvents.length}
                </p>
              </div>
              <TrendingUp className="text-blue-600" size={28} />
            </div>
          </div>

          <div className="card bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600 mb-1">Budget Remaining</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800">
                  ₹{(user.budget.total - user.budget.spent).toFixed(0)}
                </p>
              </div>
              <Sparkles className="text-green-600" size={28} />
            </div>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-purple-100 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-gray-600 mb-1">Avg Rating</p>
                <p className="text-xl md:text-2xl font-bold text-gray-800">
                  {user.history.averageRating || 'N/A'}
                </p>
              </div>
              <Sparkles className="text-purple-600" size={28} />
            </div>
          </div>
        </div>
      )}

      {/* Recommended Events */}
      <section>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center">
            <Sparkles className="mr-2 text-primary-600" size={24} />
            Recommended for You
          </h3>
          <button
            onClick={() => navigate('/events')}
            className="text-primary-600 font-semibold hover:text-primary-700 text-sm"
          >
            View All →
          </button>
        </div>

        {recommendedEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {recommendedEvents.slice(0, 6).map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onSelect={() => navigate('/events')}
                showAlerts={true}
              />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-600 mb-4">
              No recommendations yet. Update your preferences to get started!
            </p>
            <button
              onClick={() => navigate('/profile')}
              className="btn-primary"
            >
              Update Preferences
            </button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-6 md:p-8 text-white text-center">
        <h3 className="text-xl md:text-2xl font-bold mb-2">Need Help Planning?</h3>
        <p className="mb-4 text-sm md:text-base">
          Chat with our AI assistant for personalized recommendations
        </p>
        <button
          onClick={() => navigate('/chat')}
          className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors text-sm md:text-base"
        >
          Start Chatting
        </button>
      </div>
    </div>
  );
}
