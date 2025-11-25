import { Event } from '../types';
import { MapPin, Calendar, DollarSign, Star, Users, CloudRain } from 'lucide-react';
import { format } from 'date-fns';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import eventService from '../services/eventService';

interface EventCardProps {
  event: Event;
  onSelect?: (event: Event) => void;
  showAlerts?: boolean;
}

export default function EventCard({ event, onSelect, showAlerts = false }: EventCardProps) {
  const navigate = useNavigate();
  const [crowdLevel, setCrowdLevel] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    if (showAlerts) {
      // Load crowd level
      const crowd = eventService.getCrowdLevel(event.id);
      setCrowdLevel(crowd);

      // Load weather (only in production with real API key)
      eventService.getWeather(event.location.latitude, event.location.longitude)
        .then(w => setWeather(w))
        .catch(() => {});
    }
  }, [event.id, event.location, showAlerts]);

  const handleClick = () => {
    if (onSelect) {
      onSelect(event);
    }
    navigate(`/event/${event.id}`);
  };

  return (
    <div
      className="card cursor-pointer transform hover:scale-[1.02] transition-transform"
      onClick={handleClick}
    >
      <div className="relative">
        <img
          src={event.imageUrl}
          alt={event.title}
          className="w-full h-48 object-cover rounded-lg mb-4"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800';
          }}
        />
        <div className="absolute top-2 right-2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          {event.category}
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {event.description}
      </p>

      <div className="space-y-2">
        <div className="flex items-center text-gray-700 text-sm">
          <MapPin size={16} className="mr-2 text-primary-600" />
          <span>
            {event.location.city}, {event.location.country}
            {event.distance && ` (${event.distance.toFixed(1)} km away)`}
          </span>
        </div>

        <div className="flex items-center text-gray-700 text-sm">
          <Calendar size={16} className="mr-2 text-primary-600" />
          <span>{format(new Date(event.date), 'MMM dd, yyyy')}</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-gray-700 text-sm">
            <DollarSign size={16} className="mr-1 text-green-600" />
            <span className="font-semibold">
              {event.price === 0 ? 'Free' : `₹${event.price}`}
            </span>
          </div>

          <div className="flex items-center text-yellow-500">
            <Star size={16} fill="currentColor" className="mr-1" />
            <span className="text-gray-700 font-semibold">{event.rating}</span>
          </div>
        </div>

        {/* Crowd Level Indicator */}
        {showAlerts && crowdLevel && (
          <div className="flex items-center justify-between pt-2 border-t border-gray-200">
            <div className="flex items-center text-xs">
              <Users size={14} className={`mr-1 ${
                crowdLevel.percentage > 80 ? 'text-red-600' : 
                crowdLevel.percentage > 60 ? 'text-yellow-600' : 'text-green-600'
              }`} />
              <span className="text-gray-600">Crowd: {crowdLevel.level}</span>
            </div>
            {weather && (
              <div className="flex items-center text-xs">
                <CloudRain size={14} className="mr-1 text-blue-600" />
                <span className="text-gray-600">{weather.temp}°C</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
