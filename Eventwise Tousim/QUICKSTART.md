# 🚀 Quick Start Guide - Eventwise Tourism

## Step 1: Install Dependencies

Open PowerShell in the project folder and run:

```powershell
npm install
```

This will install all required packages including:
- React & React DOM
- React Router for navigation
- Zustand for state management
- Tailwind CSS for styling
- TypeScript for type safety
- Vite for fast development

## Step 2: Start Development Server

```powershell
npm run dev
```

The app will open automatically at http://localhost:3000

## Step 3: Enable Location Services

When you click "Detect Location" on the home page:
- Your browser will ask for permission to access your location
- Click "Allow" to enable location-based recommendations
- The app will show nearby events based on your position

## Step 4: Explore Features

### 🏠 Home Page
- View personalized event recommendations
- See your travel statistics
- Quick access to all features

### 🎭 Events Page
- Browse all available events
- Search by keywords
- Filter by category
- Toggle nearby events filter

### 💰 Budget Page
- Set your travel budget
- Add expenses by category
- Track spending in real-time
- View spending analytics

### 💬 Chat Page
- Ask the AI assistant questions
- Get event recommendations
- Receive travel advice
- Budget planning help

### 👤 Profile Page
- Set favorite categories
- Adjust price range
- Change search radius
- View your stats

## Troubleshooting

### Location not detected?
- Check browser permissions (usually in address bar)
- Ensure you're on HTTPS (or localhost)
- Try refreshing the page

### Styles not loading?
- Clear browser cache
- Restart development server
- Run `npm install` again

### Port 3000 already in use?
- Vite will automatically use port 3001
- Or stop the other process using port 3000

## Building for Production

```powershell
npm run build
npm run preview
```

The optimized build will be in the `dist` folder.

## Tips for Best Experience

1. **Allow Location Access**: For personalized nearby events
2. **Update Preferences**: Set your favorite categories and budget
3. **Use the Chatbot**: Ask questions in natural language
4. **Track Expenses**: Add budget items as you spend
5. **Explore Events**: Use filters to find perfect activities

Enjoy your smart travel companion! 🌍✨
