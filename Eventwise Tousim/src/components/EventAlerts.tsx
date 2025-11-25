import { AlertTriangle, Users, CloudRain, Wind, Droplets, ThermometerSun } from 'lucide-react';

interface EventAlertsProps {
  weather?: {
    temp: number;
    description: string;
    humidity: number;
    windSpeed: number;
  };
  crowdLevel?: {
    level: string;
    percentage: number;
    alert?: string;
  };
  safetyAlerts?: string[];
}

export default function EventAlerts({ weather, crowdLevel, safetyAlerts }: EventAlertsProps) {
  return (
    <div className="space-y-4">
      {/* Weather Info */}
      {weather && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <ThermometerSun className="text-blue-600 mr-2" size={20} />
            <h4 className="font-semibold text-gray-800">Weather Conditions</h4>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="flex items-center">
              <ThermometerSun size={16} className="mr-2 text-orange-500" />
              <span>{weather.temp}°C</span>
            </div>
            <div className="flex items-center">
              <CloudRain size={16} className="mr-2 text-blue-500" />
              <span className="capitalize">{weather.description}</span>
            </div>
            <div className="flex items-center">
              <Droplets size={16} className="mr-2 text-cyan-500" />
              <span>{weather.humidity}% humidity</span>
            </div>
            <div className="flex items-center">
              <Wind size={16} className="mr-2 text-gray-500" />
              <span>{weather.windSpeed} km/h</span>
            </div>
          </div>
        </div>
      )}

      {/* Crowd Level */}
      {crowdLevel && (
        <div className={`border rounded-lg p-4 ${
          crowdLevel.percentage > 80 
            ? 'bg-red-50 border-red-200' 
            : crowdLevel.percentage > 60 
            ? 'bg-yellow-50 border-yellow-200' 
            : 'bg-green-50 border-green-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Users className={`mr-2 ${
                crowdLevel.percentage > 80 
                  ? 'text-red-600' 
                  : crowdLevel.percentage > 60 
                  ? 'text-yellow-600' 
                  : 'text-green-600'
              }`} size={20} />
              <h4 className="font-semibold text-gray-800">Crowd Level</h4>
            </div>
            <span className={`text-sm font-semibold ${
              crowdLevel.percentage > 80 
                ? 'text-red-600' 
                : crowdLevel.percentage > 60 
                ? 'text-yellow-600' 
                : 'text-green-600'
            }`}>
              {crowdLevel.level}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div
              className={`h-2 rounded-full transition-all ${
                crowdLevel.percentage > 80 
                  ? 'bg-red-600' 
                  : crowdLevel.percentage > 60 
                  ? 'bg-yellow-600' 
                  : 'bg-green-600'
              }`}
              style={{ width: `${crowdLevel.percentage}%` }}
            />
          </div>
          {crowdLevel.alert && (
            <p className="text-sm text-gray-700 mt-2">⚠️ {crowdLevel.alert}</p>
          )}
        </div>
      )}

      {/* Safety Alerts */}
      {safetyAlerts && safetyAlerts.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-center mb-2">
            <AlertTriangle className="text-orange-600 mr-2" size={20} />
            <h4 className="font-semibold text-gray-800">Safety Information</h4>
          </div>
          <ul className="space-y-1 text-sm text-gray-700">
            {safetyAlerts.map((alert, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2">•</span>
                <span>{alert}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
