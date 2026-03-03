import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { WeatherData, CryptoData } from '../types';

interface HistoryChartsProps {
  weatherData: WeatherData[];
  cryptoData: CryptoData[];
  loading: boolean;
}

export function HistoryCharts({ weatherData, cryptoData, loading }: HistoryChartsProps) {
  if (loading) {
    return (
      <div className="space-y-8">
        <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  const weatherChartData = weatherData.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    temperature: parseFloat(item.temperature.toString()),
    fullDate: new Date(item.timestamp).toLocaleString(),
  }));

  const btcData = cryptoData.filter((item) => item.symbol === 'BTC');
  const ethData = cryptoData.filter((item) => item.symbol === 'ETH');

  const cryptoChartData = btcData.map((btc, index) => {
    const eth = ethData.find((e) => e.timestamp === btc.timestamp);
    return {
      time: new Date(btc.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      BTC: parseFloat(btc.price_usd.toString()),
      ETH: eth ? parseFloat(eth.price_usd.toString()) : null,
      fullDate: new Date(btc.timestamp).toLocaleString(),
    };
  });

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Temperature Trend (24 Hours)</h3>
        {weatherChartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weatherChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis
                label={{ value: 'Temperature (°F)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '8px' }}
                formatter={(value: number) => [`${value.toFixed(1)}°F`, 'Temperature']}
                labelFormatter={(label, payload) =>
                  payload[0]?.payload?.fullDate || label
                }
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
                name="Temperature"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-8">No weather history data available</p>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Cryptocurrency Prices (24 Hours)</h3>
        {cryptoChartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={cryptoChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis
                yAxisId="left"
                label={{ value: 'BTC Price (USD)', angle: -90, position: 'insideLeft' }}
                tick={{ fontSize: 12 }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                label={{ value: 'ETH Price (USD)', angle: 90, position: 'insideRight' }}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '8px' }}
                formatter={(value: number, name: string) => [
                  `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                  name,
                ]}
                labelFormatter={(label, payload) =>
                  payload[0]?.payload?.fullDate || label
                }
              />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="BTC"
                stroke="#f59e0b"
                strokeWidth={2}
                dot={{ fill: '#f59e0b', r: 4 }}
                activeDot={{ r: 6 }}
                name="Bitcoin"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="ETH"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={{ fill: '#8b5cf6', r: 4 }}
                activeDot={{ r: 6 }}
                name="Ethereum"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-500 text-center py-8">No cryptocurrency history data available</p>
        )}
      </div>
    </div>
  );
}
