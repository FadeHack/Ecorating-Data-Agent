import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar.jsx';
import { Header } from './Header.jsx';
import { RightPanel } from './RightPanel.jsx';

export function MainLayout({ 
  children, 
  conversations, 
  activeConversationId, 
  onLoadConversation, 
  onNewChat,
  onDeleteChat, 
  isMessagesEmpty, 
  isLoading,
  activeToolCalls,
  onCloseRightPanel
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Auto-close sidebar on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    
    // Initial check
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSelectConversation = (id) => {
    onLoadConversation(id);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const handleNewChat = () => {
    onNewChat();
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#0E0E10] text-zinc-100 overflow-hidden font-sans selection:bg-purple-500/30">
      
      <Sidebar 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        conversations={conversations}
        activeId={activeConversationId}
        onSelect={onLoadConversation}
        onDeleteChat={onDeleteChat}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="md:hidden absolute inset-0 bg-black/60 backdrop-blur-sm z-20 transition-opacity duration-300" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <Header 
          toggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          onNewChat={handleNewChat}
          isNewChatDisabled={isMessagesEmpty}
          isLoading={isLoading}
        />

        {/* Dynamic Chat Content rendered here */}
        {children}

      </div>

      {/* Right Drawer Panel */}
      <RightPanel 
        activeToolCalls={activeToolCalls} 
        onClose={onCloseRightPanel} 
      />

    </div>
  );
}
