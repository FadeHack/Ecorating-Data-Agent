import { useState, useRef, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';

export function ChatInput({ onSend, isLoading }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize the textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [text]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSend(text.trim());
      setText('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const hasText = text.trim().length > 0;

  return (
    <div className="w-full px-4 max-w-3xl mx-auto drop-shadow-2xl">
      <form 
        onSubmit={handleSubmit} 
        className="relative bg-[#202022] border border-zinc-700/60 rounded-3xl flex items-end p-2 transition-shadow focus-within:ring-2 focus-within:ring-zinc-600/50"
      >
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message EcoRatings..."
          disabled={isLoading}
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 pl-4 py-3 pr-12 focus:outline-none resize-none min-h-[52px] max-h-[200px] overflow-y-auto leading-relaxed"
          rows="1"
        />
        
        <div className="absolute right-3 bottom-3 flex items-center">
          <button
            type="submit"
            disabled={!hasText || isLoading}
            className={`
              aspect-square h-8 w-8 rounded-full flex items-center justify-center transition-all duration-200
              ${hasText && !isLoading
                ? 'bg-[#A259FF] text-white hover:bg-[#904BE5] scale-100 shadow-sm'
                : 'bg-zinc-700/50 text-zinc-500 cursor-not-allowed scale-95'}
            `}
            title="Send message"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-zinc-500 border-t-zinc-100 rounded-full animate-spin" />
            ) : (
              <FiArrowUp strokeWidth={3} size={16} />
            )}
          </button>
        </div>
      </form>
      <div className="text-center mt-3 text-[11px] text-zinc-500 font-medium">
        AI can make mistakes. Please verify important energy and emissions data.
      </div>
    </div>
  );
}
