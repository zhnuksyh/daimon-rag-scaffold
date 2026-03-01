import {
  Plus,
  MessageSquare,
  Database,
  Settings,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activeTab: 'chat' | 'kb';
  onTabChange: (tab: 'chat' | 'kb') => void;
  onNewChat: () => void;
}

export function Sidebar({ isOpen, activeTab, onTabChange, onNewChat }: SidebarProps) {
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
        {[1, 2, 3].map((i) => (
          <button
            key={i}
            className="flex items-center gap-2 px-3 py-2 w-full rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors text-left truncate"
          >
            <MessageSquare size={14} />
            Project Discussion {i}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-1">
        <button
          onClick={() => onTabChange(activeTab === 'chat' ? 'kb' : 'chat')}
          className={`flex items-center gap-2 px-3 py-2 w-full rounded-md transition-colors ${
            activeTab === 'kb'
              ? 'bg-black text-white dark:bg-white dark:text-black'
              : 'hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
          }`}
        >
          <Database size={16} /> Knowledge Base
        </button>
        <button className="flex items-center gap-2 px-3 py-2 w-full rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors">
          <Settings size={16} /> Settings
        </button>
      </div>
    </aside>
  );
}
