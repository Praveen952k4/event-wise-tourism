import { useState } from 'react';
import { useStore } from '../store/useStore';
import EventCard from '../components/EventCard';
import { Search, Filter, MapPin } from 'lucide-react';
import locationService from '../services/locationService';

export default function EventsPage() {
  const { events, currentLocation, user } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showNearby, setShowNearby] = useState(false);

  const categories = ['All', 'Music', 'Culture', 'Adventure', 'Food', 'Nature', 'Sports'];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;

    const matchesLocation = !showNearby || (currentLocation && 
      locationService.calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        event.location.latitude,
        event.location.longitude
      ) <= (user?.preferences.radius || 50));

    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Discover Events</h2>
        <p className="text-gray-600 text-sm md:text-base">Find the perfect activities in Tamil Nadu</p>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search events in Tamil Nadu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10 text-sm md:text-base"
          />
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <Filter size={20} className="text-gray-600 flex-shrink-0" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 md:px-4 py-2 rounded-full font-semibold transition-colors whitespace-nowrap text-sm ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Location Toggle */}
        {currentLocation && (
          <div className="flex items-center">
            <input
              type="checkbox"
              id="nearby"
              checked={showNearby}
              onChange={(e) => setShowNearby(e.target.checked)}
              className="mr-2 h-4 w-4 text-primary-600 rounded"
            />
            <label htmlFor="nearby" className="flex items-center text-gray-700 cursor-pointer text-sm">
              <MapPin size={16} className="mr-1" />
              Show only nearby events in Tamil Nadu
            </label>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-gray-600">
        Found {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
      </div>

      {/* Events Grid */}
      {filteredEvents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} showAlerts={true} />
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">No events found matching your criteria</p>
          <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
