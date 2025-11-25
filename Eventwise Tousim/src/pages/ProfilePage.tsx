import { useState } from 'react';
import { useStore } from '../store/useStore';
import { User, MapPin, DollarSign, Settings, Save } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUserPreferences } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  const [preferences, setPreferences] = useState(user?.preferences || {
    categories: [],
    priceRange: { min: 0, max: 1000 },
    radius: 50,
  });

  const allCategories = ['Music', 'Culture', 'Adventure', 'Food', 'Nature', 'Sports'];

  const handleSave = () => {
    updateUserPreferences(preferences);
    setIsEditing(false);
    alert('Preferences updated successfully!');
  };

  const toggleCategory = (category: string) => {
    if (preferences.categories.includes(category)) {
      setPreferences({
        ...preferences,
        categories: preferences.categories.filter((c) => c !== category),
      });
    } else {
      setPreferences({
        ...preferences,
        categories: [...preferences.categories, category],
      });
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Profile</h2>
        <p className="text-gray-600 text-sm md:text-base">Manage your account and preferences</p>
      </div>

      {/* User Info Card */}
      <div className="card">
        <div className="flex flex-col sm:flex-row items-center sm:items-start mb-6">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center mb-4 sm:mb-0 sm:mr-4">
            <User size={32} className="text-white" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800">{user.name}</h3>
            <p className="text-sm md:text-base text-gray-600">{user.email}</p>
            <div className="mt-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  user.role === 'admin'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {user.role === 'admin' ? '👑 Admin' : '👤 User'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
          <div className="text-center">
            <p className="text-xl md:text-2xl font-bold text-gray-800">
              {user.history.visitedEvents.length}
            </p>
            <p className="text-xs md:text-sm text-gray-600">Events Visited</p>
          </div>
          <div className="text-center">
            <p className="text-xl md:text-2xl font-bold text-gray-800">
              ₹{user.budget.spent.toFixed(0)}
            </p>
            <p className="text-xs md:text-sm text-gray-600">Total Spent</p>
          </div>
          <div className="text-center">
            <p className="text-xl md:text-2xl font-bold text-gray-800">
              {user.history.favoriteCategories.length || 0}
            </p>
            <p className="text-xs md:text-sm text-gray-600">Favorite Categories</p>
          </div>
        </div>
      </div>

      {/* Preferences Card */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <Settings className="mr-2 text-primary-600" size={24} />
            Preferences
          </h3>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-primary text-sm py-2 px-4"
            >
              Edit
            </button>
          ) : (
            <div className="flex gap-2">
              <button onClick={handleSave} className="btn-primary text-sm py-2 px-4">
                <Save size={16} className="inline mr-1" />
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setPreferences(user.preferences);
                }}
                className="btn-secondary text-sm py-2 px-4"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Favorite Categories */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Favorite Categories
          </label>
          <div className="flex flex-wrap gap-2">
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => isEditing && toggleCategory(category)}
                disabled={!isEditing}
                className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                  preferences.categories.includes(category)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                } ${!isEditing && 'cursor-default'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
            <DollarSign size={16} className="mr-1" />
            Price Range (₹{preferences.priceRange.min} - ₹{preferences.priceRange.max})
          </label>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-600">Min Price</label>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={preferences.priceRange.min}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    priceRange: {
                      ...preferences.priceRange,
                      min: parseInt(e.target.value),
                    },
                  })
                }
                disabled={!isEditing}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs text-gray-600">Max Price</label>
              <input
                type="range"
                min="100"
                max="2000"
                step="50"
                value={preferences.priceRange.max}
                onChange={(e) =>
                  setPreferences({
                    ...preferences,
                    priceRange: {
                      ...preferences.priceRange,
                      max: parseInt(e.target.value),
                    },
                  })
                }
                disabled={!isEditing}
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Search Radius */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3 flex items-center">
            <MapPin size={16} className="mr-1" />
            Search Radius ({preferences.radius} km)
          </label>
          <input
            type="range"
            min="5"
            max="200"
            step="5"
            value={preferences.radius}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                radius: parseInt(e.target.value),
              })
            }
            disabled={!isEditing}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>5 km</span>
            <span>200 km</span>
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="card bg-gradient-to-br from-green-50 to-green-100">
        <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Budget Overview</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs md:text-sm text-gray-600 mb-1">Total Budget</p>
            <p className="text-xl md:text-2xl font-bold text-gray-800">
              ₹{user.budget.total.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs md:text-sm text-gray-600 mb-1">Remaining</p>
            <p className="text-xl md:text-2xl font-bold text-green-600">
              ₹{(user.budget.total - user.budget.spent).toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
