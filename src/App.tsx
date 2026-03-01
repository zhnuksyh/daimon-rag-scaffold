import { ThemeProvider } from './contexts/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { useChat } from './hooks/useChat';
import { useKnowledgeBase } from './hooks/useKnowledgeBase';
import { MessageList } from './components/chat/MessageList';
import { ChatInput } from './components/chat/ChatInput';
import { StatsGrid } from './components/kb/StatsGrid';
import { FileUploader } from './components/kb/FileUploader';
import { FileList } from './components/kb/FileList';

function AppContent() {
  const { messages, isLoading, sendMessage, clearMessages } = useChat();
  const { files, totalChunks, totalFiles, isProcessing, uploadFiles, deleteFile } =
    useKnowledgeBase();

  const chatView = (
    <>
      <MessageList messages={messages} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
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

  return (
    <MainLayout
      chatView={chatView}
      kbView={kbView}
      onNewChat={clearMessages}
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
