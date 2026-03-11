import { FiX, FiTool } from 'react-icons/fi';
import { BsLightningCharge } from 'react-icons/bs';

export function RightPanel({ activeToolCalls, onClose }) {
  const isOpen = activeToolCalls && activeToolCalls.length > 0;

  return (
    <div 
      className={`
        ${isOpen ? 'translate-x-0 w-80 lg:w-96 border-l border-zinc-800' : 'translate-x-[120%] w-0'}
        overflow-hidden transition-all duration-300 ease-in-out flex-shrink-0 
        bg-[#131315] absolute md:relative right-0 z-30 h-full flex flex-col shadow-2xl md:shadow-none
      `}
    >
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-zinc-800/60 bg-[#18181A]">
        <div className="flex items-center gap-2 text-zinc-300">
          <FiTool size={14} className="text-purple-500" />
          <h2 className="font-semibold text-xs tracking-wider uppercase font-mono">
            Reasoning Engine
          </h2>
        </div>
        <button 
          onClick={onClose}
          className="text-zinc-500 hover:text-zinc-300 transition-colors p-1"
        >
          <FiX size={18} />
        </button>
      </div>
      
      {/* Body: Map through tools */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar bg-[#0E0E10] inset-shadow-sm">
        {isOpen && activeToolCalls.map((call, idx) => (
          <div 
            key={idx} 
            className="bg-[#18181B] border border-zinc-800/60 rounded-2xl overflow-hidden shadow-sm flex flex-col"
          >
            {/* Tool Header */}
            <div className="bg-zinc-900/40 px-4 py-2 flex items-center gap-2 border-b border-zinc-800/60">
              <BsLightningCharge size={12} className="text-yellow-500/80" />
              <span className="font-mono text-[11px] text-zinc-300">{call.tool}</span>
            </div>
            
            {/* Tool Body */}
            <div className="p-3 space-y-4 font-mono text-[11px] overflow-x-auto custom-scrollbar">
              
              {/* Inputs block */}
              <div>
                <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-semibold mb-1 block">Request Arguments</span>
                <div className="bg-black/20 p-2.5 rounded-lg text-zinc-300 whitespace-pre-wrap break-words border border-black/20 text-[10px] leading-relaxed">
                  {JSON.stringify(call.args, null, 2)}
                </div>
              </div>

              {/* Outputs block */}
              <div>
                <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-semibold mb-1 block">Returned Content</span>
                <div className="bg-purple-950/10 p-2.5 rounded-lg text-purple-400/80 whitespace-pre-wrap break-words border border-purple-900/20 text-[10px] leading-relaxed">
                  {JSON.stringify(call.result, null, 2)}
                </div>
              </div>

            </div>
          </div>
        ))}

        {isOpen && (
          <div className="text-center pt-8 pb-4 text-[10px] text-zinc-600 font-mono tracking-widest">
            END OF REASONING
          </div>
        )}
      </div>
    </div>
  );
}
