import { useRef, useState, type DragEvent } from 'react';
import { CloudUpload, Loader2 } from 'lucide-react';

interface FileUploaderProps {
  onUpload: (files: FileList) => void;
  isProcessing: boolean;
}

export function FileUploader({ onUpload, isProcessing }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files);
      e.target.value = '';
    }
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`border border-dashed rounded-2xl p-12 flex flex-col items-center justify-center transition-colors cursor-pointer group mb-8 ${
        isDragging
          ? 'border-black dark:border-white bg-gray-100 dark:bg-gray-700/50'
          : 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800/30 hover:bg-white dark:hover:bg-gray-800/50'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.md,.txt,.text,.markdown"
        multiple
        className="hidden"
        onChange={handleInputChange}
      />
      <div className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 shadow-sm flex items-center justify-center text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors mb-4">
        {isProcessing ? (
          <Loader2 size={24} className="animate-spin" />
        ) : (
          <CloudUpload size={24} />
        )}
      </div>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100">
        {isProcessing ? 'Processing...' : isDragging ? 'Drop files here' : 'Upload New Documents'}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        PDF, Markdown, or Text files (Max 50MB)
      </p>
    </div>
  );
}
