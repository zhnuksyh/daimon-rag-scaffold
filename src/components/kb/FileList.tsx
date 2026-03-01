import { FileText, Trash2, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import type { KBFile } from '../../types';

interface FileListProps {
  files: KBFile[];
  onDelete: (fileId: string) => void;
}

export function FileList({ files, onDelete }: FileListProps) {
  if (files.length === 0) {
    return (
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <FileText size={18} /> Indexed Files
        </h3>
        <div className="text-center py-8 text-gray-400">
          No files uploaded yet. Drop or click above to get started.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
        <FileText size={18} /> Indexed Files ({files.length})
      </h3>
      {files.map((file) => (
        <div
          key={file.id}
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
              <div className="text-xs text-gray-400 flex items-center gap-2">
                {file.size} • {file.date}
                {file.status === 'done' && (
                  <span className="flex items-center gap-1 text-green-500">
                    <CheckCircle size={12} /> {file.chunkCount} chunks
                  </span>
                )}
                {file.status === 'error' && (
                  <span className="flex items-center gap-1 text-red-500">
                    <AlertCircle size={12} /> Failed
                  </span>
                )}
                {file.status !== 'done' && file.status !== 'error' && (
                  <span className="flex items-center gap-1 text-amber-500">
                    <Loader2 size={12} className="animate-spin" /> {file.status}...
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            onClick={() => onDelete(file.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md transition-all"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
