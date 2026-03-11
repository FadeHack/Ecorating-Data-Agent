import { useState, useEffect } from 'react';
import { useChat } from './hooks/useChat.js';
import { MainLayout } from './components/layout/MainLayout.jsx';
import { MessageList } from './components/MessageList.jsx';
import { ChatInput } from './components/ChatInput.jsx';
import { agentApi } from './services/api.service.js';
import { DeleteConfirmModal } from './components/ui/DeleteConfirmModal.jsx';

function App() {
  const { messages, isLoading, error, sendMessage, clearChat, loadConversation, conversationId } = useChat();
  const [conversations, setConversations] = useState([]);
  const [activeToolCalls, setActiveToolCalls] = useState(null);
  const [deleteModalState, setDeleteModalState] = useState({ isOpen: false, conversationId: null });

  // Fetch all historic conversations
  const fetchConversations = async () => {
    try {
      const history = await agentApi.getConversations();
      setConversations(history);
    } catch (err) {
      console.error('Failed to load sidebar conversations:', err);
    }
  };

  // Keep sidebar updated when switching or creating chats
  useEffect(() => {
    fetchConversations();
  }, [conversationId]); // Refetch when active conversation changes

  const handleDeleteChat = async (idToDelete) => {
    setDeleteModalState({ isOpen: true, conversationId: idToDelete });
  };

  const confirmDeleteChat = async () => {
    const idToDelete = deleteModalState.conversationId;
    if (!idToDelete) return;

    try {
      await agentApi.deleteConversation(idToDelete);
      // Remove from sidebar list
      setConversations(prev => prev.filter(c => c.id !== idToDelete));
      // If deleting the active chat, reset the view
      if (idToDelete === conversationId) {
        clearChat();
      }
    } catch (err) {
      console.error("Failed to delete chat:", err);
    } finally {
      setDeleteModalState({ isOpen: false, conversationId: null });
    }
  };

  return (
    <MainLayout
      conversations={conversations}
      activeConversationId={conversationId}
      onLoadConversation={loadConversation}
      onNewChat={clearChat}
      onDeleteChat={handleDeleteChat}
      isMessagesEmpty={messages.length === 0}
      isLoading={isLoading}
      activeToolCalls={activeToolCalls}
      onCloseRightPanel={() => setActiveToolCalls(null)}
    >
      <main className="flex-1 overflow-hidden flex flex-col relative w-full pt-4">
        <div className="flex-1 overflow-y-auto z-10 flex flex-col items-center custom-scrollbar">
          <MessageList 
            messages={messages} 
            isLoading={isLoading} 
            error={error} 
            onOpenReasoning={setActiveToolCalls}
            onSelectPrompt={sendMessage}
          />
        </div>
      </main>

      {/* Input Area securely docked at bottom */}
      <div className="w-full z-20 pb-4 md:pb-8 pt-2 bg-gradient-to-t from-[#0E0E10] via-[#0E0E10] to-transparent">
        <ChatInput onSend={sendMessage} disabled={isLoading} />
      </div>

      <DeleteConfirmModal 
        isOpen={deleteModalState.isOpen}
        onCancel={() => setDeleteModalState({ isOpen: false, conversationId: null })}
        onConfirm={confirmDeleteChat}
      />
    </MainLayout>
  );
}

export default App;
