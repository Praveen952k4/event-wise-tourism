import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Location, Event, ChatMessage, BudgetItem } from '../types';

interface AppState {
  user: User | null;
  currentLocation: Location | null;
  events: Event[];
  recommendedEvents: Event[];
  chatMessages: ChatMessage[];
  
  // Actions
  setUser: (user: User) => void;
  setCurrentLocation: (location: Location) => void;
  setEvents: (events: Event[]) => void;
  setRecommendedEvents: (events: Event[]) => void;
  addChatMessage: (message: ChatMessage) => void;
  addBudgetItem: (item: BudgetItem) => void;
  removeBudgetItem: (itemId: string) => void;
  updateUserPreferences: (preferences: Partial<User['preferences']>) => void;
  addToHistory: (eventId: string) => void;
}

const defaultUser: User = {
  id: '1',
  name: 'Travel Explorer',
  email: 'explorer@eventwise.in',
  role: 'user',
  preferences: {
    categories: ['Culture', 'Adventure', 'Food', 'Nature'],
    priceRange: { min: 0, max: 5000 },
    radius: 100,
  },
  history: {
    visitedEvents: [],
    favoriteCategories: [],
    totalSpent: 0,
    averageRating: 0,
  },
  budget: {
    total: 25000,
    spent: 0,
    items: [],
    currency: 'INR',
  },
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      user: defaultUser,
      currentLocation: null,
      events: [],
      recommendedEvents: [],
      chatMessages: [],

      setUser: (user) => set({ user }),
      
      setCurrentLocation: (location) => set({ currentLocation: location }),
      
      setEvents: (events) => set({ events }),
      
      setRecommendedEvents: (events) => set({ recommendedEvents: events }),
      
      addChatMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        })),
      
      addBudgetItem: (item) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                budget: {
                  ...state.user.budget,
                  spent: state.user.budget.spent + item.amount,
                  items: [...state.user.budget.items, item],
                },
              }
            : state.user,
        })),
      
      removeBudgetItem: (itemId) =>
        set((state) => {
          if (!state.user) return state;
          
          const itemToRemove = state.user.budget.items.find(i => i.id === itemId);
          if (!itemToRemove) return state;
          
          return {
            user: {
              ...state.user,
              budget: {
                ...state.user.budget,
                spent: state.user.budget.spent - itemToRemove.amount,
                items: state.user.budget.items.filter(i => i.id !== itemId),
              },
            },
          };
        }),
      
      updateUserPreferences: (preferences) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                preferences: { ...state.user.preferences, ...preferences },
              }
            : state.user,
        })),
      
      addToHistory: (eventId) =>
        set((state) => ({
          user: state.user
            ? {
                ...state.user,
                history: {
                  ...state.user.history,
                  visitedEvents: [...state.user.history.visitedEvents, eventId],
                },
              }
            : state.user,
        })),
    }),
    {
      name: 'eventwise-storage',
    }
  )
);
