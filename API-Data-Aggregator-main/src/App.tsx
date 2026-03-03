import { useState, useEffect } from 'react';
import { RefreshCw, BarChart3, Home } from 'lucide-react';
import { WeatherCard } from './components/WeatherCard';
import { NewsCard } from './components/NewsCard';
import { CryptoCard } from './components/CryptoCard';
import { StatusCard } from './components/StatusCard';
import { HistoryCharts } from './components/HistoryCharts';
import { api } from './api/client';
import { WeatherData, NewsData, CryptoData, ApiStatus } from './types';

type View = 'dashboard' | 'history';

function App() {
  const [view, setView] = useState<View>('dashboard');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [news, setNews] = useState<NewsData[]>([]);
  const [crypto, setCrypto] = useState<CryptoData[]>([]);
  const [status, setStatus] = useState<Record<string, ApiStatus> | null>(null);
  const [weatherHistory, setWeatherHistory] = useState<WeatherData[]>([]);
  const [cryptoHistory, setCryptoHistory] = useState<CryptoData[]>([]);

  const [loading, setLoading] = useState({
    weather: true,
    news: true,
    crypto: true,
    status: true,
    history: false,
  });

  const [errors, setErrors] = useState({
    weather: null as string | null,
    news: null as string | null,
    crypto: null as string | null,
    status: null as string | null,
  });

  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());

  const fetchDashboardData = async () => {
    try {
      const weatherData = await api.getLatestWeather();
      setWeather(weatherData);
      setErrors((prev) => ({ ...prev, weather: null }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, weather: 'Data temporarily unavailable' }));
    } finally {
      setLoading((prev) => ({ ...prev, weather: false }));
    }

    try {
      const newsData = await api.getLatestNews(10);
      setNews(newsData);
      setErrors((prev) => ({ ...prev, news: null }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, news: 'Data temporarily unavailable' }));
    } finally {
      setLoading((prev) => ({ ...prev, news: false }));
    }

    try {
      const cryptoData = await api.getLatestCrypto();
      setCrypto(cryptoData);
      setErrors((prev) => ({ ...prev, crypto: null }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, crypto: 'Data temporarily unavailable' }));
    } finally {
      setLoading((prev) => ({ ...prev, crypto: false }));
    }

    try {
      const statusData = await api.getApiStatus();
      setStatus(statusData);
      setErrors((prev) => ({ ...prev, status: null }));
    } catch (err) {
      setErrors((prev) => ({ ...prev, status: 'Data temporarily unavailable' }));
    } finally {
      setLoading((prev) => ({ ...prev, status: false }));
    }
  };

  const fetchHistoryData = async () => {
    setLoading((prev) => ({ ...prev, history: true }));
    try {
      const [weatherHist, cryptoHist] = await Promise.all([
        api.getWeatherHistory(24),
        api.getCryptoHistory(24),
      ]);
      setWeatherHistory(weatherHist);
      setCryptoHistory(cryptoHist);
    } catch (err) {
      console.error('Failed to fetch history data:', err);
    } finally {
      setLoading((prev) => ({ ...prev, history: false }));
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    if (view === 'history') {
      await fetchHistoryData();
    }
    setLastRefresh(new Date());
    setRefreshing(false);
  };

  const handleManualFetch = async () => {
    try {
      setRefreshing(true);
      await api.triggerFetch();
      setTimeout(() => {
        handleRefresh();
      }, 2000);
    } catch (err) {
      console.error('Failed to trigger fetch:', err);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 300000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (view === 'history') {
      fetchHistoryData();
    }
  }, [view]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">API Data Aggregator</h1>
              <p className="text-sm text-gray-600 mt-1">
                Real-time data from multiple sources
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className={`flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors ${
                  refreshing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
              <button
                onClick={handleManualFetch}
                disabled={refreshing}
                className={`flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors ${
                  refreshing ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                Fetch New Data
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setView('dashboard')}
              className={`flex items-center px-3 py-4 border-b-2 transition-colors ${
                view === 'dashboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <Home className="w-5 h-5 mr-2" />
              Dashboard
            </button>
            <button
              onClick={() => setView('history')}
              className={`flex items-center px-3 py-4 border-b-2 transition-colors ${
                view === 'history'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              Historical Data
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'dashboard' && (
          <>
            <div className="mb-4 text-sm text-gray-600">
              Last refreshed: {lastRefresh.toLocaleTimeString()}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              <WeatherCard data={weather} loading={loading.weather} error={errors.weather} />
              <NewsCard data={news} loading={loading.news} error={errors.news} />
              <CryptoCard data={crypto} loading={loading.crypto} error={errors.crypto} />
            </div>
            <div className="grid grid-cols-1">
              <StatusCard status={status} loading={loading.status} error={errors.status} />
            </div>
          </>
        )}

        {view === 'history' && (
          <HistoryCharts
            weatherData={weatherHistory}
            cryptoData={cryptoHistory}
            loading={loading.history}
          />
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-600">
            Multi-API Data Aggregator - Powered by Flask & React
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
