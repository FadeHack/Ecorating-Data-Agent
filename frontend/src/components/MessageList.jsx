import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { BsStars } from 'react-icons/bs';
import { FiTool } from 'react-icons/fi';

export function MessageList({ messages, isLoading, error, onOpenReasoning, onSelectPrompt }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, error]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 w-full max-w-3xl mx-auto p-4 flex flex-col justify-center items-center text-center">
        <div className="w-12 h-12 bg-[#202022] text-zinc-300 rounded-2xl flex items-center justify-center mb-6 border border-zinc-700/50 shadow-sm">
          <BsStars size={24} />
        </div>
        <h2 className="text-xl font-medium text-zinc-200 mb-2">Good afternoon</h2>
        <p className="max-w-md text-zinc-400 text-sm mb-12">
          How can I help you analyze your sustainability data today?
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl px-4">
          <div 
            onClick={() => onSelectPrompt && onSelectPrompt("What were Acme Corp's Scope 1 emissions in 2023?")}
            className="bg-[#202022]/80 hover:bg-[#202022] border border-zinc-700/40 p-4 rounded-2xl text-sm text-zinc-400 text-left cursor-pointer transition-colors"
          >
            <span className="block text-zinc-200 font-medium mb-1">Analyze Emissions</span>
            "What were Acme Corp's Scope 1 emissions in 2023?"
          </div>
          <div 
            onClick={() => onSelectPrompt && onSelectPrompt("Which supplier is greener: GreenParts or EcoSource?")}
            className="bg-[#202022]/80 hover:bg-[#202022] border border-zinc-700/40 p-4 rounded-2xl text-sm text-zinc-400 text-left cursor-pointer transition-colors"
          >
            <span className="block text-zinc-200 font-medium mb-1">Compare Suppliers</span>
            "Which supplier is greener: GreenParts or EcoSource?"
          </div>
          
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 space-y-8">
      {messages.map((msg) => {
        const isUser = msg.role === 'user';
        return (
          <div key={msg.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
            {isUser ? (
              // User Message (Bubbled)
              <div className="bg-[#A259FF] text-white px-5 py-3.5 rounded-3xl max-w-[85%] text-[15px] leading-relaxed shadow-sm">
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            ) : (
              // Agent Message (Transparent, Claude style)
              <div className="flex gap-4 max-w-full">
                {/* Agent Avatar */}
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-500 border border-purple-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <BsStars size={16} />
                </div>
                
                <div className="flex-col min-w-0">
                  {/* Tools Drawer Toggle */}
                  {msg.toolCalls && msg.toolCalls.length > 0 && (
                    <button 
                      onClick={() => onOpenReasoning(msg.toolCalls)}
                      className="mb-4 flex items-center gap-1.5 px-3 py-1.5 bg-[#18181A] hover:bg-[#202022] border border-zinc-700/50 rounded-full text-[10px] uppercase tracking-widest font-mono text-zinc-400 hover:text-zinc-200 transition-colors shadow-sm"
                    >
                      <FiTool size={10} className="text-purple-500/80" />
                      View {msg.toolCalls.length} internal tool{msg.toolCalls.length !== 1 ? 's' : ''}
                    </button>
                  )}
                  
                  {/* Content */}
                  <div className="prose prose-invert prose-zinc max-w-none text-[15px] leading-relaxed">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Loading Indicator */}
      {isLoading && (
        <div className="flex gap-4 max-w-full">
          <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-500 border border-purple-500/20 flex items-center justify-center flex-shrink-0 mt-1">
            <BsStars size={16} />
          </div>
          <div className="min-w-0 mt-2 flex items-center gap-2">
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></span>
            </span>
          </div>
        </div>
      )}

      {/* Error Indicator */}
      {error && (
        <div className="flex justify-center mt-4">
          <div className="bg-red-900/20 border border-red-900/50 text-red-400 px-4 py-3 rounded-2xl text-sm max-w-md text-center">
            {error}
          </div>
        </div>
      )}

      <div ref={bottomRef} className="h-safe" />
    </div>
  );
}
