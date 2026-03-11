import { FiMenu, FiRefreshCcw } from 'react-icons/fi';

export function Header({ 
  toggleSidebar, 
  onNewChat, 
  isNewChatDisabled, 
  isLoading 
}) {
  return (
    <header className="flex items-center justify-between px-4 py-3 z-10 sticky top-0 bg-[#0E0E10]/80 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleSidebar}
          className="text-zinc-400 hover:text-zinc-200 p-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
          aria-label="Toggle Sidebar"
        >
          <FiMenu size={20} />
        </button>
        <div className="flex items-center gap-2">
           <img 
             src="/ecoratinglogo.png" 
             alt="EcoRatings Logo" 
             className="h-6 w-auto hidden sm:block object-contain"
           />
           <span className="bg-purple-500/10 text-purple-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider hidden sm:block">
             Data Agent
           </span>
        </div>
      </div>
      
      <button
        onClick={onNewChat}
        disabled={isNewChatDisabled || isLoading}
        className="
          flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-xl transition-all
          bg-[#A259FF] text-white hover:bg-[#904BE5]
          disabled:opacity-40 disabled:hover:bg-[#A259FF] disabled:cursor-not-allowed shadow-sm
        "
        title="Start new conversation"
      >
        <FiRefreshCcw size={14} className={isLoading ? "animate-spin" : ""} />
        <span className="hidden sm:inline">New Chat</span>
      </button>
    </header>
  );
}
