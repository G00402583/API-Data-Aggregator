import { ApiResponse, WeatherData, NewsData, CryptoData, ApiStatus } from '../types';

const API_BASE_URL = 'http://localhost:5001/api';

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }

  const result: ApiResponse<T> = await response.json();

  if (!result.success) {
    throw new Error(result.error || 'Unknown error');
  }

  return result.data;
}

export const api = {
  getLatestWeather: () => fetchAPI<WeatherData>('/weather/latest'),
  getLatestNews: (limit = 10) => fetchAPI<NewsData[]>(`/news/latest?limit=${limit}`),
  getLatestCrypto: () => fetchAPI<CryptoData[]>('/crypto/latest'),
  getWeatherHistory: (hours = 24) => fetchAPI<WeatherData[]>(`/history/weather?hours=${hours}`),
  getCryptoHistory: (hours = 24) => fetchAPI<CryptoData[]>(`/history/crypto?hours=${hours}`),
  getApiStatus: () => fetchAPI<Record<string, ApiStatus>>('/status'),

  triggerFetch: async () => {
    const response = await fetch(`${API_BASE_URL}/fetch/trigger`, {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error(`Trigger failed: ${response.statusText}`);
    }

    return response.json();
  },
};
