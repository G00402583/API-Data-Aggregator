import { Newspaper, ExternalLink } from 'lucide-react';
import { NewsData } from '../types';

interface NewsCardProps {
  data: NewsData[];
  loading: boolean;
  error: string | null;
}

export function NewsCard({ data, loading, error }: NewsCardProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/3 mb-4"></div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="mb-4">
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800 flex items-center">
          <Newspaper className="w-5 h-5 mr-2" />
          Top News
        </h3>
        <p className="text-red-500 text-sm">{error}</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2 text-gray-800 flex items-center">
          <Newspaper className="w-5 h-5 mr-2" />
          Top News
        </h3>
        <p className="text-gray-500 text-sm">No news available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 transition-all hover:shadow-lg">
      <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
        <Newspaper className="w-5 h-5 mr-2" />
        Top News
      </h3>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {data.slice(0, 10).map((article) => (
          <div
            key={article.id}
            className="border-b border-gray-200 pb-3 last:border-b-0 hover:bg-gray-50 p-2 rounded transition-colors"
          >
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors flex items-start">
                {article.headline}
                <ExternalLink className="w-3 h-3 ml-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h4>
              <div className="flex items-center justify-between mt-1">
                <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                  {article.source}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(article.published_at || article.timestamp).toLocaleDateString()}
                </span>
              </div>
            </a>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Last updated: {data[0] ? new Date(data[0].timestamp).toLocaleString() : 'N/A'}
        </p>
      </div>
    </div>
  );
}
