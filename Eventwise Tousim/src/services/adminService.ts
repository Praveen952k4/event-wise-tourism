import { Event, UserRole } from '../types';

class AdminService {
  private events: Event[] = [];

  /**
   * Check if user has admin role
   */
  isAdmin(role?: UserRole): boolean {
    return role === 'admin';
  }

  /**
   * Initialize with existing events
   */
  setEvents(events: Event[]) {
    this.events = events;
  }

  /**
   * Get all events (admin view)
   */
  getAllEvents(): Event[] {
    return this.events;
  }

  /**
   * Create a new event (admin only)
   */
  createEvent(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>, userId: string): Event {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString(),
      createdBy: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.events.push(newEvent);
    return newEvent;
  }

  /**
   * Update an existing event (admin only)
   */
  updateEvent(eventId: string, updates: Partial<Event>): Event | null {
    const index = this.events.findIndex(e => e.id === eventId);
    if (index === -1) return null;

    this.events[index] = {
      ...this.events[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    return this.events[index];
  }

  /**
   * Delete an event (admin only)
   */
  deleteEvent(eventId: string): boolean {
    const index = this.events.findIndex(e => e.id === eventId);
    if (index === -1) return false;

    this.events.splice(index, 1);
    return true;
  }

  /**
   * Get events created by a specific admin
   */
  getEventsByAdmin(adminId: string): Event[] {
    return this.events.filter(e => e.createdBy === adminId);
  }

  /**
   * Get event statistics
   */
  getStatistics() {
    const categories = this.events.reduce((acc, event) => {
      acc[event.category] = (acc[event.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const avgPrice = this.events.reduce((sum, e) => sum + e.price, 0) / this.events.length || 0;
    const avgRating = this.events.reduce((sum, e) => sum + e.rating, 0) / this.events.length || 0;

    return {
      totalEvents: this.events.length,
      categories,
      averagePrice: avgPrice,
      averageRating: avgRating,
      freeEvents: this.events.filter(e => e.price === 0).length,
      paidEvents: this.events.filter(e => e.price > 0).length,
    };
  }
}

export const adminService = new AdminService();
