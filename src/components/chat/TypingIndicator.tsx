import { Bot } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex gap-4 p-6 bg-white dark:bg-[#121212]">
      <div className="w-8 h-8 rounded shrink-0 flex items-center justify-center bg-[#1a1a1a] text-white">
        <Bot size={18} />
      </div>
      <div className="flex-1 space-y-2 max-w-3xl">
        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
          DAIMON ASSISTANT
        </div>
        <div className="flex items-center gap-1.5 h-6">
          <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
