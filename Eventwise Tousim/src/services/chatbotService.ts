import { User, Event } from '../types';

class ChatbotService {
  private conversationContext: string[] = [];
  private userContext: User | null = null;
  private eventsContext: Event[] = [];

  /**
   * Set user context for personalized responses
   */
  setUserContext(user: User | null, events: Event[]): void {
    this.userContext = user;
    this.eventsContext = events;
  }

  /**
   * Process user message and generate bot response with NLP
   */
  async processMessage(userMessage: string): Promise<string> {
    this.conversationContext.push(userMessage);

    // Normalize the message
    const normalizedMessage = userMessage.toLowerCase().trim();

    // Intent recognition with NLP
    const intent = this.recognizeIntent(normalizedMessage);
    
    // Entity extraction
    const entities = this.extractEntities(normalizedMessage);
    
    // Generate personalized response
    const response = await this.generateResponse(intent, normalizedMessage, entities);

    return response;
  }

  /**
   * Recognize user intent using advanced NLP patterns
   */
  private recognizeIntent(message: string): string {
    const intents = {
      greeting: /^(hi|hello|hey|good morning|good evening|greetings|namaste)/i,
      budget_query: /(how much|what's my budget|budget status|spending|spent|remaining)/i,
      budget_plan: /(plan budget|budget plan|manage money|save money|reduce cost|budget advice|budget tips)/i,
      budget_add: /(add expense|spent|paid|bought|cost me)/i,
      event_recommend: /(recommend|suggest|show me|find me|what should i|what can i do|things to do)/i,
      event_search: /(search|look for|find|events about|activities in)/i,
      event_details: /(tell me about|details|information about|what is)/i,
      location: /(where|location|place|near me|nearby|around|distance|tamil nadu|chennai|ooty|madurai)/i,
      personal_assist: /(help me|assist|guide me|plan my|organize|itinerary)/i,
      weather: /(weather|temperature|forecast|rain|sunny|climate|crowd)/i,
      transport: /(transport|travel|taxi|uber|bus|train|flight|how to reach)/i,
      food: /(restaurant|food|eat|dining|cuisine|meal|breakfast|lunch|dinner)/i,
      accommodation: /(hotel|accommodation|stay|lodging|hostel|where to stay)/i,
      category: /(culture|adventure|food|nature|music|sports|festival|temple|beach|mountain)/i,
      price_filter: /(cheap|expensive|free|under|below|budget-friendly|affordable)/i,
      thank: /(thank|thanks|appreciate|helpful)/i,
      emergency: /(emergency|hospital|police|help urgent)/i,
    };

    // Check for multiple intents and return the most specific one
    const matchedIntents: string[] = [];
    for (const [intent, pattern] of Object.entries(intents)) {
      if (pattern.test(message)) {
        matchedIntents.push(intent);
      }
    }

    // Priority order for overlapping intents
    const priority = [
      'emergency',
      'budget_add',
      'budget_plan',
      'budget_query',
      'event_recommend',
      'event_search',
      'event_details',
      'personal_assist',
      'category',
      'price_filter',
      'location',
      'weather',
      'thank',
      'greeting',
    ];

    for (const intent of priority) {
      if (matchedIntents.includes(intent)) {
        return intent;
      }
    }

    return 'general';
  }

  /**
   * Extract entities from user message (NLP entity recognition)
   */
  private extractEntities(message: string): {
    category?: string;
    price?: number;
    location?: string;
    date?: string;
  } {
    const entities: any = {};

    // Extract category
    const categories = ['culture', 'adventure', 'food', 'nature', 'music', 'sports', 'festival'];
    for (const cat of categories) {
      if (message.includes(cat)) {
        entities.category = cat.charAt(0).toUpperCase() + cat.slice(1);
        break;
      }
    }

    // Extract price mentions
    const priceMatch = message.match(/(?:under|below|less than|₹|rs\.?|rupees?)\s*(\d+)/i);
    if (priceMatch) {
      entities.price = parseInt(priceMatch[1]);
    }

    // Extract location mentions
    const locations = ['chennai', 'ooty', 'madurai', 'mahabalipuram', 'pondicherry', 'kodaikanal', 'kanyakumari', 'mudumalai'];
    for (const loc of locations) {
      if (message.includes(loc)) {
        entities.location = loc.charAt(0).toUpperCase() + loc.slice(1);
        break;
      }
    }

    // Extract time mentions
    if (message.match(/today|tonight|now/i)) {
      entities.date = 'today';
    } else if (message.match(/tomorrow/i)) {
      entities.date = 'tomorrow';
    } else if (message.match(/weekend|saturday|sunday/i)) {
      entities.date = 'weekend';
    }

    return entities;
  }

  /**
   * Generate contextual response based on intent and entities (NLP Response Generation)
   */
  private async generateResponse(intent: string, message: string, entities: any): Promise<string> {
    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 800));

    switch (intent) {
      case 'greeting':
        return this.handleGreeting();
      
      case 'budget_query':
        return this.handleBudgetQuery();
      
      case 'budget_plan':
        return this.handleBudgetPlan();
      
      case 'budget_add':
        return this.handleBudgetAdd(message);
      
      case 'event_recommend':
        return this.handleEventRecommendation(entities);
      
      case 'event_search':
        return this.handleEventSearch(entities);
      
      case 'event_details':
        return this.handleEventDetails(message);
      
      case 'personal_assist':
        return this.handlePersonalAssistance();
      
      case 'category':
        return this.handleCategoryQuery(entities);
      
      case 'price_filter':
        return this.handlePriceFilter(entities);
      
      case 'location':
        return this.handleLocationQuery(entities);
      
      case 'weather':
        return this.handleWeatherQuery();
      
      case 'thank':
        return "You're welcome! I'm always here to help. Is there anything else you'd like to know about your Tamil Nadu travel plans? 😊";
      
      case 'emergency':
        return "⚠️ **EMERGENCY SERVICES**\n\n🚨 Dial **112** - All emergencies in India\n🚑 Ambulance: 102/108\n🚓 Police: 100\n🔥 Fire: 101\n\n📍 Tourist Helpline: 1363\n📞 Women Helpline: 1091\n\nIf this is a real emergency, please call immediately! Stay safe.";
      
      default:
        return this.handleGeneral();
    }
  }

  private handleGreeting(): string {
    const greetings = [
      "Hello! 👋 I'm your personal Tamil Nadu tourism assistant. I can help you discover amazing events, manage your budget, and plan the perfect trip!",
      "Namaste! 🙏 Welcome to your AI travel companion. Ready to explore Tamil Nadu? I'm here to assist with events, budgets, and personalized recommendations!",
      "Hi there! 😊 I'm here to make your Tamil Nadu journey unforgettable. Ask me about events, budget planning, or get personalized travel suggestions!"
    ];
    return greetings[Math.floor(Math.random() * greetings.length)] + "\n\nWhat would you like to explore today?";
  }

  private handleBudgetQuery(): string {
    if (!this.userContext) {
      return "I can help you track your budget! Please set up your profile first to see detailed budget information.";
    }

    const budget = this.userContext.budget;
    const remaining = budget.total - budget.spent;
    const percentSpent = ((budget.spent / budget.total) * 100).toFixed(1);
    
    let budgetStatus = "**💰 Your Budget Status**\n\n";
    budgetStatus += `Total Budget: ₹${budget.total.toLocaleString()}\n`;
    budgetStatus += `Spent: ₹${budget.spent.toLocaleString()} (${percentSpent}%)\n`;
    budgetStatus += `Remaining: ₹${remaining.toLocaleString()}\n\n`;
    
    if (remaining < budget.total * 0.2) {
      budgetStatus += "⚠️ You're running low on budget! Consider free or low-cost activities.";
    } else if (remaining > budget.total * 0.8) {
      budgetStatus += "✅ Great! You have plenty of budget left. Time to explore premium events!";
    } else {
      budgetStatus += "👍 You're managing your budget well. Keep tracking your expenses!";
    }
    
    budgetStatus += `\n\n📊 Recent expenses: ${budget.items.length} items`;
    
    return budgetStatus;
  }

  private handleBudgetPlan(): string {
    if (!this.userContext) {
      return "Let me help you create a budget plan! First, tell me your total budget for the trip.";
    }

    const budget = this.userContext.budget;
    const remaining = budget.total - budget.spent;
    
    const suggestions = "**💡 Smart Budget Planning Tips**\n\n";
    
    let plan = suggestions;
    plan += "**Recommended Budget Allocation:**\n";
    plan += `🎭 Events & Activities: ₹${(remaining * 0.4).toFixed(0)} (40%)\n`;
    plan += `🍽️ Food & Dining: ₹${(remaining * 0.3).toFixed(0)} (30%)\n`;
    plan += `🚗 Transportation: ₹${(remaining * 0.15).toFixed(0)} (15%)\n`;
    plan += `🛍️ Shopping & Misc: ₹${(remaining * 0.10).toFixed(0)} (10%)\n`;
    plan += `💸 Emergency Fund: ₹${(remaining * 0.05).toFixed(0)} (5%)\n\n`;
    
    plan += "**Money-Saving Tips:**\n";
    plan += "• Book events in advance for discounts\n";
    plan += "• Look for free cultural events and temple visits\n";
    plan += "• Use public transport or share rides\n";
    plan += "• Try local street food for authentic experiences\n";
    plan += "• Visit during off-peak seasons\n\n";
    
    // Find budget-friendly events
    const affordableEvents = this.eventsContext
      .filter(e => e.price <= remaining * 0.1)
      .slice(0, 3);
    
    if (affordableEvents.length > 0) {
      plan += "**Budget-Friendly Events for You:**\n";
      affordableEvents.forEach(event => {
        plan += `• ${event.title} - ${event.price === 0 ? 'FREE' : '₹' + event.price}\n`;
      });
    }
    
    return plan;
  }

  private handleBudgetAdd(message: string): string {
    // Extract amount from message
    const amountMatch = message.match(/(\d+)/);
    if (amountMatch) {
      const amount = parseInt(amountMatch[1]);
      return `I'll help you add ₹${amount} to your expenses. Please use the Budget page to add this expense with details like category and description for better tracking! 📝`;
    }
    return "To add an expense, please tell me the amount. For example: 'I spent 500 rupees on food' or use the Budget page for detailed tracking.";
  }

  private handleEventRecommendation(entities: any): string {
    if (!this.userContext || this.eventsContext.length === 0) {
      return "I'd love to recommend events! Please allow location access or visit the Events page to see all available activities in Tamil Nadu.";
    }

    const budget = this.userContext.budget;
    const remaining = budget.total - budget.spent;
    
    let recommendations = "**🎯 Personalized Event Recommendations**\n\n";
    
    // Filter events based on entities
    let filteredEvents = [...this.eventsContext];
    
    if (entities.category) {
      filteredEvents = filteredEvents.filter(e => e.category === entities.category);
    }
    
    if (entities.price) {
      filteredEvents = filteredEvents.filter(e => e.price <= entities.price);
    } else {
      // Filter by remaining budget
      filteredEvents = filteredEvents.filter(e => e.price <= remaining);
    }
    
    if (entities.location) {
      filteredEvents = filteredEvents.filter(e => 
        e.location.city?.toLowerCase().includes(entities.location.toLowerCase()) ||
        e.location.country?.toLowerCase().includes(entities.location.toLowerCase())
      );
    }
    
    // Get top 5 recommendations
    const topEvents = filteredEvents.slice(0, 5);
    
    if (topEvents.length === 0) {
      return "I couldn't find events matching your criteria. Try adjusting your filters or visit the Events page to see all available activities!";
    }
    
    if (entities.category) {
      recommendations += `Based on your interest in **${entities.category}**, here are my top picks:\n\n`;
    } else if (entities.price) {
      recommendations += `Here are great events under ₹${entities.price}:\n\n`;
    } else {
      recommendations += "Based on your preferences and budget, I recommend:\n\n";
    }
    
    topEvents.forEach((event, index) => {
      recommendations += `${index + 1}. **${event.title}**\n`;
      recommendations += `   📍 ${event.location.city || 'Tamil Nadu'}\n`;
      recommendations += `   💰 ${event.price === 0 ? 'FREE' : '₹' + event.price}\n`;
      recommendations += `   ⭐ ${event.rating}/5 rating\n`;
      if (event.description) {
        recommendations += `   📝 ${event.description.substring(0, 80)}...\n`;
      }
      recommendations += '\n';
    });
    
    recommendations += "Visit the **Events page** to see more details and book your favorites! 🎫";
    
    return recommendations;
  }

  private handleEventSearch(entities: any): string {
    const suggestions = "**🔍 Smart Event Search**\n\n";
    
    let search = suggestions;
    search += "I can help you find events! Try asking:\n\n";
    search += "• 'Show me cultural events in Chennai'\n";
    search += "• 'Find adventure activities under ₹2000'\n";
    search += "• 'What food events are happening?'\n";
    search += "• 'Recommend free events near me'\n";
    search += "• 'Find temple tours in Madurai'\n\n";
    
    if (entities.category || entities.location || entities.price) {
      return this.handleEventRecommendation(entities);
    }
    
    search += "**Available Categories:**\n";
    search += "🎭 Culture • 🏔️ Adventure • 🍽️ Food\n";
    search += "🌳 Nature • 🎵 Music • ⚽ Sports • 🎉 Festival\n\n";
    
    search += "**Popular Tamil Nadu Destinations:**\n";
    search += "📍 Chennai • Ooty • Madurai • Mahabalipuram\n";
    search += "📍 Pondicherry • Kodaikanal • Kanyakumari\n";
    
    return search;
  }

  private handleEventDetails(message: string): string {
    // Try to find event by name in message
    const event = this.eventsContext.find(e => 
      message.toLowerCase().includes(e.title.toLowerCase())
    );
    
    if (event) {
      let details = `**${event.title}** 🎉\n\n`;
      details += `📍 **Location:** ${event.location.city || 'Tamil Nadu'}\n`;
      const eventDate = typeof event.date === 'string' ? new Date(event.date) : event.date;
      details += `📅 **Date:** ${eventDate.toLocaleDateString()}\n`;
      details += `💰 **Price:** ${event.price === 0 ? 'FREE' : '₹' + event.price}\n`;
      details += `⭐ **Rating:** ${event.rating}/5\n`;
      details += `🏷️ **Category:** ${event.category}\n\n`;
      details += `📝 **Description:**\n${event.description}\n\n`;
      details += "Ready to book? Check the Events page for more details! 🎫";
      return details;
    }
    
    return "I'd love to share event details! Please tell me which event you're interested in, or visit the Events page to browse all activities.";
  }

  private handlePersonalAssistance(): string {
    const assistance = "**🤝 Personal Travel Assistant**\n\n";
    
    let help = assistance;
    help += "I'm your AI travel companion for Tamil Nadu! Here's how I can assist:\n\n";
    
    help += "**🎯 Event Discovery**\n";
    help += "• Find events based on your interests\n";
    help += "• Get personalized recommendations\n";
    help += "• Filter by budget, category, location\n\n";
    
    help += "**💰 Budget Management**\n";
    help += "• Track all your expenses\n";
    help += "• Get budget planning advice\n";
    help += "• Find cost-effective activities\n";
    help += "• Smart spending suggestions\n\n";
    
    help += "**📍 Location Services**\n";
    help += "• Discover nearby events\n";
    help += "• Get distance and directions\n";
    help += "• Weather and crowd alerts\n\n";
    
    help += "**✨ Smart Features**\n";
    help += "• Learn from your preferences\n";
    help += "• Safety and travel tips\n";
    help += "• Real-time event updates\n";
    help += "• 24/7 chat support\n\n";
    
    help += "Just ask me anything! Examples:\n";
    help += "• 'Plan my 3-day Chennai trip'\n";
    help += "• 'What's my budget status?'\n";
    help += "• 'Recommend beach activities'\n";
    help += "• 'Help me save money'";
    
    return help;
  }

  private handleCategoryQuery(entities: any): string {
    if (entities.category) {
      return this.handleEventRecommendation(entities);
    }
    
    let categories = "**🎭 Event Categories in Tamil Nadu**\n\n";
    
    const categoryInfo: {[key: string]: string} = {
      Culture: "🎭 Temples, festivals, dance, traditional arts",
      Adventure: "🏔️ Trekking, wildlife, water sports, camping",
      Food: "🍽️ Food tours, cooking classes, local cuisine",
      Nature: "🌳 Hill stations, beaches, national parks, gardens",
      Music: "🎵 Concerts, classical music, folk performances",
      Sports: "⚽ Cricket, adventure sports, marathons",
      Festival: "🎉 Cultural celebrations, temple festivals, fairs"
    };
    
    for (const [cat, desc] of Object.entries(categoryInfo)) {
      categories += `**${cat}**\n${desc}\n\n`;
    }
    
    categories += "Tell me which category interests you, and I'll recommend the best events!";
    
    return categories;
  }

  private handlePriceFilter(entities: any): string {
    if (entities.price) {
      return this.handleEventRecommendation(entities);
    }
    
    const freeEvents = this.eventsContext.filter(e => e.price === 0);
    const cheapEvents = this.eventsContext.filter(e => e.price > 0 && e.price <= 500);
    const midEvents = this.eventsContext.filter(e => e.price > 500 && e.price <= 2000);
    
    let pricing = "**💰 Events by Price Range**\n\n";
    pricing += `🆓 **Free Events:** ${freeEvents.length} available\n`;
    pricing += `💵 **Budget-Friendly (₹1-500):** ${cheapEvents.length} events\n`;
    pricing += `💳 **Mid-Range (₹501-2000):** ${midEvents.length} events\n`;
    pricing += `💎 **Premium (₹2000+):** ${this.eventsContext.length - freeEvents.length - cheapEvents.length - midEvents.length} events\n\n`;
    
    pricing += "**Top Free Events:**\n";
    freeEvents.slice(0, 3).forEach(event => {
      pricing += `• ${event.title} - ${event.location.city || 'Tamil Nadu'}\n`;
    });
    
    pricing += "\n💡 **Tip:** Many temples and beaches in Tamil Nadu are free to visit!\n\n";
    pricing += "Tell me your budget, and I'll find perfect events for you!";
    
    return pricing;
  }

  private handleLocationQuery(entities: any): string {
    if (entities.location) {
      return this.handleEventRecommendation(entities);
    }
    
    let locations = "**📍 Top Tamil Nadu Destinations**\n\n";
    
    const destInfo: {[key: string]: string} = {
      Chennai: "🏙️ Capital city - Marina Beach, temples, culture, food",
      Ooty: "🏔️ Hill station - Tea gardens, scenic views, trekking",
      Madurai: "🕌 Temple city - Meenakshi Temple, heritage, festivals",
      Mahabalipuram: "🗿 UNESCO site - Rock temples, beach, ancient monuments",
      Pondicherry: "🌊 French colony - Beaches, cafes, Auroville, serenity",
      Kodaikanal: "🌄 Hill resort - Lakes, valleys, waterfalls, cool climate",
      Kanyakumari: "🌅 Southern tip - Sunrise/sunset, three seas meet",
      Mudumalai: "🦁 Wildlife - National park, tiger reserve, safari"
    };
    
    for (const [loc, desc] of Object.entries(destInfo)) {
      locations += `**${loc}**\n${desc}\n\n`;
    }
    
    locations += "Which destination would you like to explore? I'll show you the best events there!";
    
    return locations;
  }

  private handleWeatherQuery(): string {
    return "**🌤️ Weather & Crowd Information**\n\n" +
      "I provide real-time weather and crowd alerts for events!\n\n" +
      "**Current Features:**\n" +
      "• Temperature & humidity\n" +
      "• Weather conditions\n" +
      "• Crowd level indicators\n" +
      "• Safety alerts\n\n" +
      "**Best Time to Visit Tamil Nadu:**\n" +
      "🌡️ October to March - Pleasant weather\n" +
      "🌧️ June to September - Monsoon season\n" +
      "☀️ April to May - Hot summer\n\n" +
      "Visit the Events page to see weather info for specific activities!";
  }

  private handleGeneral(): string {
    const responses = [
      "I'm here to help! You can ask me about:\n• Event recommendations\n• Budget planning\n• Travel tips for Tamil Nadu\n• Location suggestions\n\nWhat would you like to know?",
      
      "I can assist with many things! Try asking:\n• 'What events are near me?'\n• 'Help me plan my budget'\n• 'Recommend cultural activities'\n• 'Show me free events'\n\nWhat interests you?",
      
      "Let me help you explore Tamil Nadu! I can:\n✨ Suggest personalized events\n💰 Manage your budget\n📍 Find nearby activities\n🎯 Plan your perfect trip\n\nJust ask!"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  /**
   * Get conversation suggestions
   */
  getSuggestions(): string[] {
    return [
      'What events are near me?',
      'Help me plan my budget',
      'Show me cultural activities',
      'What can I do under ₹1000?',
      'Recommend adventure activities',
      'Plan my Chennai trip',
    ];
  }

  /**
   * Clear conversation context
   */
  clearContext(): void {
    this.conversationContext = [];
  }
}

export default new ChatbotService();
