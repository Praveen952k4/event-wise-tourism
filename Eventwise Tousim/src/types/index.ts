export interface Location {
  latitude: number;
  longitude: number;
  city?: string;
  country?: string;
}

export type UserRole = 'user' | 'admin';

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  location: Location;
  date: string;
  price: number;
  imageUrl: string;
  rating: number;
  distance?: number;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserPreference {
  categories: string[];
  priceRange: {
    min: number;
    max: number;
  };
  radius: number; // in kilometers
}

export interface UserHistory {
  visitedEvents: string[];
  favoriteCategories: string[];
  totalSpent: number;
  averageRating: number;
}

export interface BudgetItem {
  id: string;
  category: string;
  amount: number;
  description: string;
  date: string;
}

export interface Budget {
  total: number;
  spent: number;
  items: BudgetItem[];
  currency: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role?: UserRole;
  preferences: UserPreference;
  history: UserHistory;
  budget: Budget;
}
