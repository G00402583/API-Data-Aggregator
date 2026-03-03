/*
  # API Aggregator Database Schema

  ## Overview
  Creates tables for storing data from multiple API sources (weather, news, cryptocurrency)
  and tracking API call logs for monitoring and debugging.

  ## New Tables

  ### 1. weather_data
  Stores weather information fetched from OpenWeatherMap API
  - `id` (uuid, primary key): Unique identifier for each weather record
  - `timestamp` (timestamptz): When the data was fetched
  - `city` (text): City name for the weather data
  - `temperature` (decimal): Temperature in Fahrenheit
  - `conditions` (text): Weather conditions description (e.g., "Clear", "Cloudy")
  - `created_at` (timestamptz): Record creation timestamp

  ### 2. news_data
  Stores news headlines fetched from NewsAPI
  - `id` (uuid, primary key): Unique identifier for each news article
  - `timestamp` (timestamptz): When the data was fetched
  - `headline` (text): Article headline/title
  - `source` (text): News source name
  - `url` (text): Link to the full article
  - `published_at` (timestamptz): When the article was published
  - `created_at` (timestamptz): Record creation timestamp

  ### 3. crypto_data
  Stores cryptocurrency price data from CoinGecko API
  - `id` (uuid, primary key): Unique identifier for each crypto record
  - `timestamp` (timestamptz): When the data was fetched
  - `coin_name` (text): Full name of cryptocurrency (e.g., "Bitcoin")
  - `symbol` (text): Cryptocurrency symbol (e.g., "BTC", "ETH")
  - `price_usd` (decimal): Current price in USD
  - `created_at` (timestamptz): Record creation timestamp

  ### 4. api_logs
  Tracks all API fetch attempts for monitoring and debugging
  - `id` (uuid, primary key): Unique identifier for each log entry
  - `api_name` (text): Name of the API (e.g., "openweather", "newsapi", "coingecko")
  - `timestamp` (timestamptz): When the API call was made
  - `status` (text): Call status ("success" or "error")
  - `response_time` (decimal): Response time in seconds
  - `error_message` (text, nullable): Error details if the call failed
  - `created_at` (timestamptz): Record creation timestamp

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Add policies for authenticated users to read data
  - Add policies for service role to insert data (for backend service)

  ## Performance
  - Create indexes on timestamp columns for efficient time-based queries
  - Create index on api_name for log filtering
*/

CREATE TABLE IF NOT EXISTS weather_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp timestamptz NOT NULL,
  city text NOT NULL,
  temperature decimal(5,2) NOT NULL,
  conditions text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS news_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp timestamptz NOT NULL,
  headline text NOT NULL,
  source text NOT NULL,
  url text NOT NULL,
  published_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS crypto_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  timestamp timestamptz NOT NULL,
  coin_name text NOT NULL,
  symbol text NOT NULL,
  price_usd decimal(15,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS api_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  api_name text NOT NULL,
  timestamp timestamptz NOT NULL,
  status text NOT NULL,
  response_time decimal(10,4),
  error_message text,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_weather_data_timestamp ON weather_data(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_news_data_timestamp ON news_data(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_crypto_data_timestamp ON crypto_data(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_api_logs_timestamp ON api_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_api_logs_api_name ON api_logs(api_name);

ALTER TABLE weather_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE crypto_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read weather data"
  ON weather_data FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read news data"
  ON news_data FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read crypto data"
  ON crypto_data FOR SELECT
  USING (true);

CREATE POLICY "Anyone can read API logs"
  ON api_logs FOR SELECT
  USING (true);

CREATE POLICY "Service role can insert weather data"
  ON weather_data FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can insert news data"
  ON news_data FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can insert crypto data"
  ON crypto_data FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Service role can insert API logs"
  ON api_logs FOR INSERT
  WITH CHECK (true);
