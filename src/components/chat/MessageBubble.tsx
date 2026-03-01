import { Bot, User } from 'lucide-react';
import type { Message } from '../../types';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className="flex gap-4 group">
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 shadow-sm ${
          isAssistant
            ? 'bg-black text-white dark:bg-white dark:text-black'
            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300'
        }`}
      >
        {isAssistant ? <Bot size={18} /> : <User size={18} />}
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <div className="font-semibold text-xs mb-1 text-gray-400 uppercase tracking-tight">
          {isAssistant ? 'Daimon Assistant' : 'You'}
        </div>
        <div
          className={`text-[15px] leading-relaxed ${
            isAssistant
              ? 'text-gray-800 dark:text-gray-200'
              : 'text-gray-700 dark:text-gray-300'
          }`}
        >
          {message.content}
        </div>
      </div>
    </div>
  );
}
