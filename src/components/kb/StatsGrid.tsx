export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Total Chunks
        </div>
        <div className="text-2xl font-bold dark:text-gray-100">12,482</div>
      </div>
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Embedding Model
        </div>
        <div className="text-sm font-bold dark:text-gray-100">text-embedding-004</div>
      </div>
      <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
          Vector DB
        </div>
        <div className="text-sm font-bold dark:text-gray-100">Supabase (768d)</div>
      </div>
    </div>
  );
}
