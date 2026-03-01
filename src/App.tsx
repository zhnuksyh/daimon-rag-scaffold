import { useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { useChat } from './hooks/useChat';
import { useThreads } from './hooks/useThreads';
import { useKnowledgeBase } from './hooks/useKnowledgeBase';
import { MessageList } from './components/chat/MessageList';
import { ChatInput } from './components/chat/ChatInput';
import { StatsGrid } from './components/kb/StatsGrid';
import { FileUploader } from './components/kb/FileUploader';
import { FileList } from './components/kb/FileList';
import { SettingsPanel } from './components/settings/SettingsPanel';

function AppContent() {
  const {
    messages,
    isLoading,
    sendMessage,
    clearMessages,
    loadMessages,
    setOnMessagesChange,
  } = useChat();
  const {
    threads,
    activeThread,
    activeThreadId,
    createThread,
    switchThread,
    deleteThread,
    updateThreadMessages,
  } = useThreads();
  const { files, totalChunks, totalFiles, isProcessing, uploadFiles, deleteFile } =
    useKnowledgeBase();

  // Sync messages back to thread storage
  useEffect(() => {
    setOnMessagesChange((msgs) => {
      if (activeThreadId) {
        updateThreadMessages(activeThreadId, msgs);
      }
    });
  }, [setOnMessagesChange, updateThreadMessages, activeThreadId]);

  // Load messages when switching threads
  useEffect(() => {
    if (activeThread) {
      loadMessages(activeThread.messages);
    }
  }, [activeThreadId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleNewChat = () => {
    createThread();
    clearMessages();
  };

  const handleSwitchThread = (id: string) => {
    switchThread(id);
  };

  const handleSendMessage = (content: string) => {
    let currentThreadId = activeThreadId;
    if (!currentThreadId) {
      currentThreadId = createThread();
    }
    // We defer sendMessage slightly if we just created a thread, 
    // to allow activeThreadId state to settle so onMessagesChange catches it
    if (!activeThreadId) {
      setTimeout(() => sendMessage(content), 0);
    } else {
      sendMessage(content);
    }
  };

  const chatView = (
    <>
      <MessageList messages={messages} />
      <ChatInput onSend={handleSendMessage} isLoading={isLoading} />
    </>
  );

  const kbView = (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Knowledge Base
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Manage your documents and vector embeddings in Supabase.
          </p>
        </div>
        <StatsGrid totalChunks={totalChunks} totalFiles={totalFiles} />
        <FileUploader onUpload={uploadFiles} isProcessing={isProcessing} />
        <FileList files={files} onDelete={deleteFile} />
      </div>
    </div>
  );

  const settingsView = <SettingsPanel />;

  return (
    <MainLayout
      chatView={chatView}
      kbView={kbView}
      settingsView={settingsView}
      onNewChat={handleNewChat}
      threads={threads}
      activeThreadId={activeThreadId}
      onSwitchThread={handleSwitchThread}
      onDeleteThread={deleteThread}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
