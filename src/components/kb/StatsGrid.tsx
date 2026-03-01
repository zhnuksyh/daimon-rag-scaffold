import { EMBEDDING_MODEL, VECTOR_DIMENSIONS } from '../../constants';

interface StatsGridProps {
  totalChunks: number;
  totalFiles: number;
}

export function StatsGrid({ totalChunks, totalFiles }: StatsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Indexed Files
        </div>
        <div className="text-2xl font-bold dark:text-gray-100">
          {totalFiles.toLocaleString()}
        </div>
      </div>
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Total Chunks
        </div>
        <div className="text-2xl font-bold dark:text-gray-100">
          {totalChunks.toLocaleString()}
        </div>
      </div>
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Embedding Model
        </div>
        <div className="text-sm font-bold dark:text-gray-100">{EMBEDDING_MODEL}</div>
      </div>
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Vector DB
        </div>
        <div className="text-sm font-bold dark:text-gray-100">
          Supabase ({VECTOR_DIMENSIONS}d)
        </div>
      </div>
    </div>
  );
}
