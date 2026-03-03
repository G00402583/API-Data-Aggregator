import { TrendingUp, Bitcoin } from 'lucide-react';
import { CryptoData } from '../types';

interface CryptoCardProps {
  data: CryptoData[];
  loading: boolean;
  error: string | null;
}

export function CryptoCard({ data, loading, error }: CryptoCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="h-16 bg-gray-200 rounded w-full mb-4"></div>
        <div className="h-16 bg-gray-200 rounded w-full"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800 flex items-center">
          <Bitcoin className="w-5 h-5 mr-2" />
          Cryptocurrency
        </h3>
        <p className="text-red-500 text-sm">{error}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800 flex items-center">
          <Bitcoin className="w-5 h-5 mr-2" />
          Cryptocurrency
        </h3>
        <p className="text-gray-500 text-sm">No crypto data available</p>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-lg shadow-md p-6 transition-all hover:shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
        <TrendingUp className="w-5 h-5 mr-2" />
        Cryptocurrency
      </h3>

      <div className="space-y-4">
        {data.map((crypto) => (
          <div
            key={crypto.id}
            className="bg-white rounded-lg p-4 border border-orange-200 hover:border-orange-300 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{crypto.coin_name}</p>
                <p className="text-xs text-gray-500">{crypto.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">
                  {formatPrice(crypto.price_usd)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-orange-200">
        <p className="text-xs text-gray-500">
          Last updated: {data[0] ? new Date(data[0].timestamp).toLocaleString() : 'N/A'}
        </p>
      </div>
    </div>
  );
}
