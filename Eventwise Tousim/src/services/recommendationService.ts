import { Event, Location, UserHistory, UserPreference } from '../types';
import locationService from './locationService';

class RecommendationService {
  /**
   * Generate event recommendations based on user history and preferences
   */
  getRecommendations(
    events: Event[],
    userHistory: UserHistory,
    userPreferences: UserPreference,
    currentLocation: Location | null
  ): Event[] {
    let scoredEvents = events.map((event) => ({
      event,
      score: this.calculateScore(event, userHistory, userPreferences, currentLocation),
    }));

    // Sort by score in descending order
    scoredEvents.sort((a, b) => b.score - a.score);

    // Return top recommendations
    return scoredEvents.slice(0, 10).map((item) => item.event);
  }

  /**
   * Calculate recommendation score for an event
   */
  private calculateScore(
    event: Event,
    userHistory: UserHistory,
    userPreferences: UserPreference,
    currentLocation: Location | null
  ): number {
    let score = 0;

    // Category preference score (40% weight)
    if (userPreferences.categories.includes(event.category)) {
      score += 40;
    }
    if (userHistory.favoriteCategories.includes(event.category)) {
      score += 20;
    }

    // Price range score (20% weight)
    const priceInRange =
      event.price >= userPreferences.priceRange.min &&
      event.price <= userPreferences.priceRange.max;
    if (priceInRange) {
      score += 20;
    }

    // Distance score (20% weight)
    if (currentLocation) {
      const distance = locationService.calculateDistance(
        currentLocation.latitude,
        currentLocation.longitude,
        event.location.latitude,
        event.location.longitude
      );
      
      if (distance <= userPreferences.radius) {
        score += 20 * (1 - distance / userPreferences.radius);
      }
    }

    // Rating score (20% weight)
    score += event.rating * 4; // Convert 5-star to 20 points

    // Boost for new events (not visited)
    if (!userHistory.visitedEvents.includes(event.id)) {
      score += 10;
    }

    return score;
  }

  /**
   * Analyze user history to determine favorite categories
   */
  analyzeFavoriteCategories(events: Event[], visitedEventIds: string[]): string[] {
    const categoryCount: { [key: string]: number } = {};

    visitedEventIds.forEach((id) => {
      const event = events.find((e) => e.id === id);
      if (event) {
        categoryCount[event.category] = (categoryCount[event.category] || 0) + 1;
      }
    });

    // Sort categories by count
    const sortedCategories = Object.entries(categoryCount)
      .sort((a, b) => b[1] - a[1])
      .map((entry) => entry[0]);

    return sortedCategories.slice(0, 3); // Top 3 categories
  }

  /**
   * Filter events by location radius
   */
  filterByLocation(
    events: Event[],
    currentLocation: Location,
    radiusKm: number
  ): Event[] {
    return events
      .map((event) => {
        const distance = locationService.calculateDistance(
          currentLocation.latitude,
          currentLocation.longitude,
          event.location.latitude,
          event.location.longitude
        );
        return { ...event, distance };
      })
      .filter((event) => event.distance! <= radiusKm)
      .sort((a, b) => a.distance! - b.distance!);
  }
}

export default new RecommendationService();
