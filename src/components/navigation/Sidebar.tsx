import {
  Plus,
  MessageSquare,
  Database,
  Settings,
  Trash2,
} from 'lucide-react';
import type { Thread } from '../../types';

interface SidebarProps {
  isOpen: boolean;
  activeTab: 'chat' | 'kb' | 'settings';
  onTabChange: (tab: 'chat' | 'kb' | 'settings') => void;
  onNewChat: () => void;
  threads: Thread[];
  activeThreadId: string | null;
  onSwitchThread: (id: string) => void;
  onDeleteThread: (id: string) => void;
}

export function Sidebar({
  isOpen,
  activeTab,
  onTabChange,
  onNewChat,
  threads,
  activeThreadId,
  onSwitchThread,
  onDeleteThread,
}: SidebarProps) {
  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-0'
      } transition-all duration-300 bg-[#f9f9f9] dark:bg-[#1e1e1e] border-r border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden`}
    >
      <div className="p-4 flex items-center justify-between">
        <button
          onClick={onNewChat}
          className="flex items-center gap-2 px-3 py-2 w-full rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium text-gray-700 dark:text-gray-300"
        >
          <Plus size={16} /> New Chat
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 space-y-1">
        <div className="text-[11px] font-semibold text-gray-400 px-3 py-2 uppercase tracking-wider">
          Recent Threads
        </div>
        {threads.length === 0 && (
          <div className="text-xs text-gray-400 px-3 py-2">No threads yet</div>
        )}
        {threads.map((thread) => (
          <div key={thread.id} className="group relative">
            <button
              onClick={() => {
                onSwitchThread(thread.id);
                onTabChange('chat');
              }}
              className={`flex items-center gap-2 px-3 py-2 w-full rounded-md transition-colors text-left truncate ${
                activeThreadId === thread.id
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                  : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
              }`}
            >
              <MessageSquare size={14} className="flex-shrink-0" />
              <span className="truncate">{thread.title}</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteThread(thread.id);
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 opacity-0 group-hover:opacity-100 transition-all"
            >
              <Trash2 size={12} />
            </button>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-1">
        <button
          onClick={() => onTabChange(activeTab === 'kb' ? 'chat' : 'kb')}
          className={`flex items-center gap-2 px-3 py-2 w-full rounded-md transition-colors ${
            activeTab === 'kb'
              ? 'bg-black text-white dark:bg-white dark:text-black'
              : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Database size={16} /> Knowledge Base
        </button>
        <button
          onClick={() => onTabChange(activeTab === 'settings' ? 'chat' : 'settings')}
          className={`flex items-center gap-2 px-3 py-2 w-full rounded-md transition-colors ${
            activeTab === 'settings'
              ? 'bg-black text-white dark:bg-white dark:text-black'
              : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Settings size={16} /> Settings
        </button>
      </div>
    </aside>
  );
}
