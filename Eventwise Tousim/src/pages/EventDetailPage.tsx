import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import eventService from '../services/eventService';
import { 
  MapPin, Calendar, DollarSign, Star, ArrowLeft, Heart, 
  Share2, Clock, Users, Navigation,
  Plus, Check
} from 'lucide-react';
import { Event } from '../types';
import EventAlerts from '../components/EventAlerts';

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { events, user, addToHistory, addBudgetItem } = useStore();
  
  const [event, setEvent] = useState<Event | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [weather, setWeather] = useState<any>(null);
  const [crowdLevel, setCrowdLevel] = useState<any>(null);
  const [safetyAlerts, setSafetyAlerts] = useState<string[]>([]);
  const [relatedEvents, setRelatedEvents] = useState<Event[]>([]);

  useEffect(() => {
    const foundEvent = events.find(e => e.id === id);
    if (foundEvent) {
      setEvent(foundEvent);
      loadEventDetails(foundEvent);
      loadRelatedEvents(foundEvent);
    }
  }, [id, events]);

  const loadEventDetails = async (event: Event) => {
    try {
      const [weatherData, crowdData, alerts] = await Promise.all([
        eventService.getWeather(event.location.latitude, event.location.longitude),
        eventService.getCrowdLevel(event.id),
        Promise.resolve(eventService.getSafetyAlerts(event.location.latitude, event.location.longitude))
      ]);

      setWeather(weatherData);
      setCrowdLevel(crowdData);
      setSafetyAlerts(alerts);
    } catch (error) {
      console.error('Error loading event details:', error);
    }
  };

  const loadRelatedEvents = (currentEvent: Event) => {
    // Find events in same category or nearby location
    const related = events
      .filter(e => 
        e.id !== currentEvent.id && 
        (e.category === currentEvent.category || 
         e.location.city === currentEvent.location.city)
      )
      .slice(0, 3);
    setRelatedEvents(related);
  };

  const handleAddToBudget = () => {
    if (!event || !user) return;

    const budgetItem = {
      id: Date.now().toString(),
      category: event.category,
      amount: event.price,
      description: `${event.title} - Event Ticket`,
      date: new Date().toISOString().split('T')[0]
    };

    addBudgetItem(budgetItem);
    setIsAdded(true);
    
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleMarkAsVisited = () => {
    if (!event) return;
    addToHistory(event.id);
    alert('Event marked as visited!');
  };

  const handleShare = () => {
    if (!event) return;
    
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleGetDirections = () => {
    if (!event) return;
    const { latitude, longitude } = event.location;
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`, '_blank');
  };

  if (!event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-64 sm:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full text-sm font-semibold">
              {event.category}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 right-4 flex gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <Heart
                className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-700'}`}
              />
            </button>
            <button
              onClick={handleShare}
              className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              <Share2 className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Title & Location */}
          <div className="absolute bottom-6 left-6 right-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {event.title}
            </h1>
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="w-5 h-5" />
              <span className="text-lg">{event.location.city}, Tamil Nadu</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="text-center">
                  <Calendar className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(event.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                <div className="text-center">
                  <DollarSign className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Price</p>
                  <p className="font-semibold text-gray-900">
                    {event.price === 0 ? 'Free' : `₹${event.price}`}
                  </p>
                </div>

                <div className="text-center">
                  <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="font-semibold text-gray-900">{event.rating}/5</p>
                </div>

                <div className="text-center">
                  <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Crowd</p>
                  <p className="font-semibold text-gray-900">
                    {crowdLevel?.level || 'Medium'}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Event</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                {event.description}
              </p>
              
              {/* Additional Details */}
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Duration</p>
                    <p className="text-gray-600">Full day experience (8-10 hours)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Meeting Point</p>
                    <p className="text-gray-600">{event.location.city}, Tamil Nadu</p>
                    {event.distance && (
                      <p className="text-sm text-primary-600">{event.distance.toFixed(1)} km from you</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Weather & Alerts */}
            <EventAlerts
              weather={weather}
              crowdLevel={crowdLevel}
              safetyAlerts={safetyAlerts}
            />

            {/* Related Events */}
            {relatedEvents.length > 0 && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Similar Events</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {relatedEvents.map((relEvent) => (
                    <div
                      key={relEvent.id}
                      onClick={() => navigate(`/event/${relEvent.id}`)}
                      className="cursor-pointer group"
                    >
                      <div className="relative rounded-lg overflow-hidden mb-2">
                        <img
                          src={relEvent.imageUrl}
                          alt={relEvent.title}
                          className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                      </div>
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {relEvent.title}
                      </h3>
                      <p className="text-sm text-gray-600">{relEvent.location.city}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Card */}
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <div className="mb-4">
                <p className="text-gray-600 text-sm mb-1">Total Price</p>
                <p className="text-3xl font-bold text-gray-900">
                  {event.price === 0 ? 'Free Entry' : `₹${event.price}`}
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleAddToBudget}
                  disabled={event.price === 0}
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                    isAdded
                      ? 'bg-green-600 text-white'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  } ${event.price === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-5 h-5" />
                      Added to Budget
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Add to Budget
                    </>
                  )}
                </button>

                <button
                  onClick={handleGetDirections}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions
                </button>

                <button
                  onClick={handleMarkAsVisited}
                  className="w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Mark as Visited
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600 text-center">
                  Free cancellation up to 24 hours before
                </p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Need Help?</h3>
              <div className="space-y-3 text-sm">
                <p className="text-gray-600">
                  Have questions about this event? Contact our support team.
                </p>
                <div className="pt-3 border-t border-gray-200">
                  <p className="text-gray-900 font-semibold">📞 +91 44 1234 5678</p>
                  <p className="text-gray-900 font-semibold">✉️ info@eventwise.in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
