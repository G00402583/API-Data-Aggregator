import { Activity, CheckCircle, XCircle } from 'lucide-react';
import { ApiStatus } from '../types';

interface StatusCardProps {
  status: Record<string, ApiStatus> | null;
  loading: boolean;
  error: string | null;
}

export function StatusCard({ status, loading, error }: StatusCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !status) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800 flex items-center">
          <Activity className="w-5 h-5 mr-2" />
          API Status
        </h3>
        <p className="text-red-500 text-sm">{error || 'No status data available'}</p>
      </div>
    );
  }

  const apiNames: Record<string, string> = {
    openweather: 'Weather API',
    newsapi: 'News API',
    coingecko: 'CoinGecko API',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 transition-all hover:shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
        <Activity className="w-5 h-5 mr-2" />
        API Status
      </h3>

      <div className="space-y-3">
        {Object.entries(status).map(([apiKey, apiStatus]) => {
          const isHealthy = apiStatus.last_success !== null;
          const successRate =
            apiStatus.total_calls > 0
              ? ((apiStatus.success_count / apiStatus.total_calls) * 100).toFixed(1)
              : '0.0';

          return (
            <div
              key={apiKey}
              className={`p-4 rounded-lg border-2 ${
                isHealthy
                  ? 'border-green-200 bg-green-50'
                  : 'border-red-200 bg-red-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  {isHealthy ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 mr-2" />
                  )}
                  <span className="font-medium text-gray-900">
                    {apiNames[apiKey] || apiKey}
                  </span>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded ${
                    isHealthy
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {isHealthy ? 'Operational' : 'Issue Detected'}
                </span>
              </div>

              <div className="text-xs text-gray-600 space-y-1">
                {apiStatus.last_success && (
                  <p>
                    Last success:{' '}
                    {new Date(apiStatus.last_success.timestamp).toLocaleString()}
                  </p>
                )}
                <p>
                  Success rate: {successRate}% ({apiStatus.success_count}/
                  {apiStatus.total_calls} calls)
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
