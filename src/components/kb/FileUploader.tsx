import { CloudUpload } from 'lucide-react';

export function FileUploader() {
  return (
    <div className="border border-dashed border-gray-300 dark:border-gray-600 rounded-2xl p-12 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/30 hover:bg-white dark:hover:bg-gray-800/50 transition-colors cursor-pointer group mb-8">
      <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors mb-4">
        <CloudUpload size={24} />
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
        Upload New Documents
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        PDF, Markdown, or Text files (Max 50MB)
      </p>
    </div>
  );
}
