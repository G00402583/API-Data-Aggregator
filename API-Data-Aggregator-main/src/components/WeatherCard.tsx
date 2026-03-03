import { Cloud, CloudRain, CloudSnow, Sun, Wind } from 'lucide-react';
import { WeatherData } from '../types';

interface WeatherCardProps {
  data: WeatherData | null;
  loading: boolean;
  error: string | null;
}

const getWeatherIcon = (conditions: string) => {
  const lowered = conditions.toLowerCase();
  if (lowered.includes('rain')) return <CloudRain className="w-12 h-12 text-blue-500" />;
  if (lowered.includes('snow')) return <CloudSnow className="w-12 h-12 text-blue-200" />;
  if (lowered.includes('cloud')) return <Cloud className="w-12 h-12 text-gray-400" />;
  if (lowered.includes('wind')) return <Wind className="w-12 h-12 text-gray-500" />;
  return <Sun className="w-12 h-12 text-yellow-500" />;
};

export function WeatherCard({ data, loading, error }: WeatherCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-16 bg-gray-200 rounded w-full mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800">Weather</h3>
        <p className="text-red-500 text-sm">{error}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800">Weather</h3>
        <p className="text-gray-500 text-sm">No data available</p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-md p-6 transition-all hover:shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Weather</h3>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          {getWeatherIcon(data.conditions)}
          <div>
            <p className="text-4xl font-bold text-gray-900">{Math.round(data.temperature)}°F</p>
            <p className="text-gray-600">{data.conditions}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-blue-200 pt-4">
        <p className="text-sm text-gray-600">
          <span className="font-medium">{data.city}</span>
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Updated: {new Date(data.timestamp).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
