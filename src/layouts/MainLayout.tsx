import { useState, type ReactNode } from 'react';
import { PanelLeft, Moon, Sun } from 'lucide-react';
import { Sidebar } from '../components/navigation/Sidebar';
import { useTheme } from '../contexts/ThemeContext';
import { APP_NAME, APP_VERSION } from '../constants';
import type { Thread } from '../types';

interface MainLayoutProps {
  chatView: ReactNode;
  kbView: ReactNode;
  settingsView: ReactNode;
  onNewChat: () => void;
  threads: Thread[];
  activeThreadId: string | null;
  onSwitchThread: (id: string) => void;
  onDeleteThread: (id: string) => void;
}

export function MainLayout({
  chatView,
  kbView,
  settingsView,
  onNewChat,
  threads,
  activeThreadId,
  onSwitchThread,
  onDeleteThread,
}: MainLayoutProps) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'chat' | 'kb' | 'settings'>('chat');
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="flex h-screen w-full text-sm antialiased">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onNewChat={() => {
          onNewChat();
          setActiveTab('chat');
        }}
        threads={threads}
        activeThreadId={activeThreadId}
        onSwitchThread={(id) => {
          onSwitchThread(id);
          setActiveTab('chat');
        }}
        onDeleteThread={onDeleteThread}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative bg-white dark:bg-[#171717] overflow-hidden">
        {/* Header */}
        <header className="h-14 border-b border-gray-100 dark:border-gray-800 flex items-center px-4 justify-between glass-effect sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500"
            >
              <PanelLeft size={20} />
            </button>
            <span className="font-semibold text-gray-800 dark:text-gray-200">
              {APP_NAME}{' '}
              <span className="text-xs font-normal text-gray-400 ml-2">
                {APP_VERSION}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-500 transition-colors"
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Content Area */}
        {activeTab === 'chat' && chatView}
        {activeTab === 'kb' && kbView}
        {activeTab === 'settings' && settingsView}
      </main>
    </div>
  );
}
