export interface WeatherData {
  id: string;
  timestamp: string;
  city: string;
  temperature: number;
  conditions: string;
  created_at: string;
}

export interface NewsData {
  id: string;
  timestamp: string;
  headline: string;
  source: string;
  url: string;
  published_at: string;
  created_at: string;
}

export interface CryptoData {
  id: string;
  timestamp: string;
  coin_name: string;
  symbol: string;
  price_usd: number;
  created_at: string;
}

export interface ApiStatus {
  last_success: {
    timestamp: string;
    response_time: number;
  } | null;
  last_error: {
    timestamp: string;
    error_message: string;
  } | null;
  total_calls: number;
  success_count: number;
  error_count: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error: string | null;
  message?: string;
}
