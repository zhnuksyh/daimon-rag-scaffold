import { FileText, Trash2 } from 'lucide-react';
import type { FileItem } from '../../types';

const SAMPLE_FILES: FileItem[] = [
  { name: 'Technical_Spec_v2.pdf', size: '2.4MB', date: 'Oct 24, 2023' },
  { name: 'Market_Analysis.md', size: '128KB', date: 'Oct 22, 2023' },
];

export function FileList() {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
        <FileText size={18} /> Indexed Files
      </h3>
      {SAMPLE_FILES.map((file, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between p-4 rounded-lg border border-gray-100 dark:border-gray-700 hover:shadow-sm transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <FileText size={20} />
            </div>
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100">
                {file.name}
              </div>
              <div className="text-xs text-gray-400">
                {file.size} • {file.date}
              </div>
            </div>
          </div>
          <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md transition-all">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
