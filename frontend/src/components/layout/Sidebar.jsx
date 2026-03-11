import { FiMessageSquare, FiX, FiTrash2 } from 'react-icons/fi';

export function Sidebar({ 
  isOpen, 
  setIsOpen, 
  conversations, 
  activeId, 
  onSelect,
  onDeleteChat
}) {
  return (
    <div 
      className={`
        ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-0'}
        overflow-hidden transition-all duration-300 ease-in-out flex-shrink-0 
        bg-[#18181A] border-r border-zinc-800 absolute md:relative z-30 h-full flex flex-col
      `}
    >
      <div className="p-4 flex items-center justify-between mt-2">
        <h2 className="font-semibold text-xs tracking-wider text-zinc-500 uppercase">Chat History</h2>
        <button 
          onClick={() => setIsOpen(false)}
          className="md:hidden text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <FiX size={20} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-3 space-y-1 custom-scrollbar">
        {conversations.length === 0 ? (
          <div className="p-4 flex text-sm text-zinc-500 justify-center text-center mt-10">
            No previous conversations.
          </div>
        ) : (
          conversations.map(conv => (
            <div
              key={conv.id}
              onClick={() => onSelect(conv.id)}
              className={`
                w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition-colors group cursor-pointer
                ${activeId === conv.id 
                  ? 'bg-zinc-800/80 text-zinc-200' 
                  : 'text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200'}
              `}
            >
              <FiMessageSquare 
                className={`flex-shrink-0 ${activeId === conv.id ? 'text-purple-500' : 'text-zinc-500 group-hover:text-zinc-400'}`} 
                size={16} 
              />
              <div className="flex-1 min-w-0 pr-2">
                <p className="text-sm truncate font-medium">{conv.preview}</p>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(conv.id);
                }}
                className="text-zinc-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-1"
                title="Delete Chat"
              >
                <FiTrash2 size={13} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
