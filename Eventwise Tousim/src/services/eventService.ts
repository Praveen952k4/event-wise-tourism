import { Event } from '../types';
import axios from 'axios';

class EventService {
  private readonly WEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY'; // Replace with actual key
  
  /**
   * Get events in Tamil Nadu region (Chennai and surrounding areas)
   * Combines local data with real-time information
   */
  async getEvents(): Promise<Event[]> {
    // Local events data for Tamil Nadu region
    const localEvents = this.getTamilNaduEvents();
    
    // You can integrate with real APIs here:
    // - Eventbrite API for real events
    // - Ticketmaster API
    // - Google Places API for tourist spots
    // For now, returning curated Tamil Nadu events
    
    return localEvents;
  }

  /**
   * Get curated events and places in Chennai and Tamil Nadu
   */
  private getTamilNaduEvents(): Event[] {
    return [
      // CULTURE EVENTS
      {
        id: '1',
        title: 'Marina Beach Festival',
        description: 'Annual beach festival with music, food stalls, and cultural performances at the iconic Marina Beach',
        category: 'Culture',
        location: {
          latitude: 13.0499,
          longitude: 80.2824,
          city: 'Chennai',
          country: 'India',
        },
        date: '2025-12-15',
        price: 0,
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        rating: 4.5,
      },
      {
        id: '2',
        title: 'Mahabalipuram Heritage Tour',
        description: 'UNESCO World Heritage Site tour featuring ancient temples and rock-cut sculptures',
        category: 'Culture',
        location: {
          latitude: 12.6208,
          longitude: 80.1989,
          city: 'Mahabalipuram',
          country: 'India',
        },
        date: '2025-12-10',
        price: 300,
        imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800',
        rating: 4.8,
      },
      {
        id: '6',
        title: 'Kapaleeshwarar Temple Tour',
        description: 'Spiritual tour of the magnificent Dravidian architecture temple in Mylapore',
        category: 'Culture',
        location: {
          latitude: 13.0339,
          longitude: 80.2691,
          city: 'Chennai',
          country: 'India',
        },
        date: '2025-12-08',
        price: 100,
        imageUrl: 'https://images.unsplash.com/photo-1582632219024-fd0e1d8dc155?w=800',
        rating: 4.7,
      },
      {
        id: '9',
        title: 'Meenakshi Temple Festival',
        description: 'Experience grand temple rituals and traditional ceremonies at Madurai Meenakshi Amman Temple',
        category: 'Culture',
        location: {
          latitude: 9.9195,
          longitude: 78.1193,
          city: 'Madurai',
          country: 'India',
        },
        date: '2025-12-18',
        price: 0,
        imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
        rating: 4.9,
      },
      {
        id: '13',
        title: 'Tanjore Art Gallery Visit',
        description: 'Explore traditional Tanjore paintings and bronze sculptures',
        category: 'Culture',
        location: {
          latitude: 10.7870,
          longitude: 79.1378,
          city: 'Thanjavur',
          country: 'India',
        },
        date: '2025-12-22',
        price: 200,
        imageUrl: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800',
        rating: 4.6,
      },
      {
        id: '19',
        title: 'Kanchipuram Silk Weaving Tour',
        description: 'Visit traditional silk weaving centers and learn about Kanchipuram sarees',
        category: 'Culture',
        location: {
          latitude: 12.8342,
          longitude: 79.7036,
          city: 'Kanchipuram',
          country: 'India',
        },
        date: '2025-12-28',
        price: 400,
        imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
        rating: 4.5,
      },

      // ADVENTURE EVENTS
      {
        id: '3',
        title: 'Nilgiri Mountain Trek',
        description: 'Guided trekking expedition through the beautiful Nilgiri Hills with tea plantation visits',
        category: 'Adventure',
        location: {
          latitude: 11.4102,
          longitude: 76.6950,
          city: 'Ooty',
          country: 'India',
        },
        date: '2025-12-20',
        price: 1500,
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        rating: 4.7,
      },
      {
        id: '14',
        title: 'Parambikulam Tiger Reserve Trek',
        description: 'Jungle trekking and wildlife spotting in Parambikulam Tiger Reserve',
        category: 'Adventure',
        location: {
          latitude: 10.3667,
          longitude: 76.9667,
          city: 'Parambikulam',
          country: 'India',
        },
        date: '2026-01-05',
        price: 2000,
        imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
        rating: 4.8,
      },
      {
        id: '15',
        title: 'Yercaud Valley Cycling',
        description: 'Mountain biking through coffee plantations and scenic valleys',
        category: 'Adventure',
        location: {
          latitude: 11.7760,
          longitude: 78.2042,
          city: 'Yercaud',
          country: 'India',
        },
        date: '2026-01-10',
        price: 800,
        imageUrl: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=800',
        rating: 4.5,
      },
      {
        id: '20',
        title: 'Rock Climbing at Gingee Fort',
        description: 'Professional rock climbing experience at the historic Gingee Fort',
        category: 'Adventure',
        location: {
          latitude: 12.2523,
          longitude: 79.4167,
          city: 'Gingee',
          country: 'India',
        },
        date: '2026-01-15',
        price: 1200,
        imageUrl: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800',
        rating: 4.6,
      },
      {
        id: '25',
        title: 'Hogenakkal Waterfall Rafting',
        description: 'Coracle ride and waterfall rafting at the spectacular Hogenakkal Falls',
        category: 'Adventure',
        location: {
          latitude: 12.1167,
          longitude: 77.7833,
          city: 'Dharmapuri',
          country: 'India',
        },
        date: '2026-01-20',
        price: 900,
        imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
        rating: 4.7,
      },

      // FOOD EVENTS
      {
        id: '4',
        title: 'Chennai Food Walk',
        description: 'Experience authentic Tamil cuisine - idli, dosa, filter coffee, and Chettinad delicacies',
        category: 'Food',
        location: {
          latitude: 13.0827,
          longitude: 80.2707,
          city: 'Chennai',
          country: 'India',
        },
        date: '2025-12-05',
        price: 500,
        imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
        rating: 4.6,
      },
      {
        id: '16',
        title: 'Chettinad Culinary Experience',
        description: 'Learn to cook authentic Chettinad cuisine with local chefs',
        category: 'Food',
        location: {
          latitude: 10.0891,
          longitude: 78.8378,
          city: 'Karaikudi',
          country: 'India',
        },
        date: '2025-12-30',
        price: 1200,
        imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
        rating: 4.8,
      },
      {
        id: '17',
        title: 'Madurai Street Food Tour',
        description: 'Taste famous jigarthanda, parotta, and local street delicacies',
        category: 'Food',
        location: {
          latitude: 9.9252,
          longitude: 78.1198,
          city: 'Madurai',
          country: 'India',
        },
        date: '2026-01-02',
        price: 400,
        imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
        rating: 4.7,
      },
      {
        id: '26',
        title: 'Filter Coffee Tasting Trail',
        description: 'Visit traditional coffee houses and learn the art of South Indian filter coffee',
        category: 'Food',
        location: {
          latitude: 13.0569,
          longitude: 80.2425,
          city: 'Chennai',
          country: 'India',
        },
        date: '2026-01-08',
        price: 300,
        imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800',
        rating: 4.5,
      },

      // NATURE EVENTS
      {
        id: '5',
        title: 'Mudumalai Wildlife Safari',
        description: 'Wildlife safari in Mudumalai National Park - spot elephants, tigers, and exotic birds',
        category: 'Nature',
        location: {
          latitude: 11.5932,
          longitude: 76.5340,
          city: 'Mudumalai',
          country: 'India',
        },
        date: '2025-12-25',
        price: 800,
        imageUrl: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
        rating: 4.9,
      },
      {
        id: '8',
        title: 'Pondicherry Beach Retreat',
        description: 'Relaxing beach getaway with French colonial heritage exploration',
        category: 'Nature',
        location: {
          latitude: 11.9139,
          longitude: 79.8145,
          city: 'Pondicherry',
          country: 'India',
        },
        date: '2025-12-12',
        price: 1500,
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800',
        rating: 4.6,
      },
      {
        id: '10',
        title: 'Kodaikanal Lake Boating',
        description: 'Peaceful boat rides and nature walks around the scenic Kodaikanal Lake',
        category: 'Nature',
        location: {
          latitude: 10.2381,
          longitude: 77.4892,
          city: 'Kodaikanal',
          country: 'India',
        },
        date: '2026-01-12',
        price: 600,
        imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        rating: 4.7,
      },
      {
        id: '11',
        title: 'Kanyakumari Sunrise View',
        description: 'Witness the spectacular sunrise at the southernmost tip of India',
        category: 'Nature',
        location: {
          latitude: 8.0883,
          longitude: 77.5385,
          city: 'Kanyakumari',
          country: 'India',
        },
        date: '2025-12-31',
        price: 0,
        imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
        rating: 4.8,
      },
      {
        id: '21',
        title: 'Point Calimere Bird Sanctuary',
        description: 'Bird watching and nature photography at the coastal sanctuary',
        category: 'Nature',
        location: {
          latitude: 10.2847,
          longitude: 79.8519,
          city: 'Vedaranyam',
          country: 'India',
        },
        date: '2026-01-18',
        price: 500,
        imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800',
        rating: 4.6,
      },

      // MUSIC EVENTS
      {
        id: '12',
        title: 'Bharatanatyam Dance Performance',
        description: 'Classical South Indian dance performance by renowned artists',
        category: 'Music',
        location: {
          latitude: 13.0524,
          longitude: 80.2506,
          city: 'Chennai',
          country: 'India',
        },
        date: '2026-01-25',
        price: 800,
        imageUrl: 'https://images.unsplash.com/photo-1598471255486-c8f5b511c2c0?w=800',
        rating: 4.8,
      },
      {
        id: '18',
        title: 'Chennai Music Season',
        description: 'December music festival featuring Carnatic classical music concerts',
        category: 'Music',
        location: {
          latitude: 13.0475,
          longitude: 80.2574,
          city: 'Chennai',
          country: 'India',
        },
        date: '2025-12-16',
        price: 600,
        imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800',
        rating: 4.9,
      },
      {
        id: '22',
        title: 'Nadaswaram Concert',
        description: 'Traditional Tamil musical instrument performance at temple',
        category: 'Music',
        location: {
          latitude: 10.9601,
          longitude: 78.0766,
          city: 'Trichy',
          country: 'India',
        },
        date: '2026-02-01',
        price: 200,
        imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=800',
        rating: 4.6,
      },
      {
        id: '27',
        title: 'Folk Music Festival',
        description: 'Celebration of Tamil folk music traditions and dance forms',
        category: 'Music',
        location: {
          latitude: 11.1271,
          longitude: 78.6569,
          city: 'Salem',
          country: 'India',
        },
        date: '2026-02-10',
        price: 300,
        imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800',
        rating: 4.5,
      },

      // SPORTS EVENTS
      {
        id: '7',
        title: 'IPL Cricket Match',
        description: 'Chennai Super Kings home match at MA Chidambaram Stadium',
        category: 'Sports',
        location: {
          latitude: 13.0626,
          longitude: 80.2795,
          city: 'Chennai',
          country: 'India',
        },
        date: '2026-04-15',
        price: 2000,
        imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32365bdbd?w=800',
        rating: 4.8,
      },
      {
        id: '23',
        title: 'Marina Beach Marathon',
        description: 'Annual marathon event along the scenic Marina Beach coastline',
        category: 'Sports',
        location: {
          latitude: 13.0499,
          longitude: 80.2824,
          city: 'Chennai',
          country: 'India',
        },
        date: '2026-02-15',
        price: 500,
        imageUrl: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800',
        rating: 4.7,
      },
      {
        id: '24',
        title: 'Kabaddi Championship',
        description: 'Tamil Nadu state level kabaddi tournament',
        category: 'Sports',
        location: {
          latitude: 11.0168,
          longitude: 76.9558,
          city: 'Coimbatore',
          country: 'India',
        },
        date: '2026-02-20',
        price: 300,
        imageUrl: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=800',
        rating: 4.5,
      },
      {
        id: '28',
        title: 'Beach Volleyball Tournament',
        description: 'Competitive beach volleyball at Marina Beach',
        category: 'Sports',
        location: {
          latitude: 13.0499,
          longitude: 80.2824,
          city: 'Chennai',
          country: 'India',
        },
        date: '2026-03-01',
        price: 0,
        imageUrl: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800',
        rating: 4.4,
      },
    ];
  }

  /**
   * Search events by query
   */
  searchEvents(events: Event[], query: string): Event[] {
    const lowerQuery = query.toLowerCase();
    return events.filter(
      (event) =>
        event.title.toLowerCase().includes(lowerQuery) ||
        event.description.toLowerCase().includes(lowerQuery) ||
        event.category.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Filter events by category
   */
  filterByCategory(events: Event[], category: string): Event[] {
    if (category === 'All') return events;
    return events.filter((event) => event.category === category);
  }

  /**
   * Get weather information for a location
   */
  async getWeather(latitude: number, longitude: number): Promise<any> {
    try {
      // Using OpenWeatherMap API - replace with your API key
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${this.WEATHER_API_KEY}`
      );
      return {
        temp: response.data.main.temp,
        description: response.data.weather[0].description,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
      };
    } catch (error) {
      // Fallback weather data for demo
      return {
        temp: 32,
        description: 'Partly cloudy',
        humidity: 65,
        windSpeed: 12,
      };
    }
  }

  /**
   * Get crowd level estimation (mock - can be integrated with real APIs)
   */
  getCrowdLevel(_eventId: string): { level: string; percentage: number; alert?: string } {
    // This can be integrated with:
    // - Google Places API (popular times)
    // - Custom crowd monitoring systems
    // - Social media sentiment analysis
    
    const crowdLevels = {
      low: { level: 'Low', percentage: 30, color: 'green' },
      medium: { level: 'Medium', percentage: 60, color: 'yellow' },
      high: { level: 'High', percentage: 85, color: 'orange', alert: 'Expect crowds' },
      very_high: { level: 'Very High', percentage: 95, color: 'red', alert: 'Heavy crowds expected!' },
    };

    // Mock logic - in real app, fetch from API
    const random = Math.random();
    if (random < 0.3) return crowdLevels.low;
    if (random < 0.6) return crowdLevels.medium;
    if (random < 0.85) return crowdLevels.high;
    return crowdLevels.very_high;
  }

  /**
   * Get safety alerts for an event location
   */
  getSafetyAlerts(_latitude: number, _longitude: number): string[] {
    // Can be integrated with:
    // - Government safety APIs
    // - Weather alert APIs
    // - Local news APIs
    // - Traffic APIs
    
    const alerts: string[] = [];
    
    // Mock alerts for demonstration
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= 18 || hour <= 6) {
      alerts.push('🌙 Travel in groups after dark');
    }
    
    // Weather-based alerts (can integrate real weather API)
    const isMonsonn = now.getMonth() >= 9 || now.getMonth() <= 2; // Oct to Feb in Tamil Nadu
    if (isMonsonn) {
      alerts.push('🌧️ Monsoon season - carry umbrella');
    }
    
    return alerts;
  }
}

export default new EventService();
