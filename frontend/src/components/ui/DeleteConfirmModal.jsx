import { FiAlertTriangle } from 'react-icons/fi';

export function DeleteConfirmModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      ></div>
      
      {/* Modal */}
      <div className="bg-[#18181A] border border-zinc-800 rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden z-10 animate-in fade-in zoom-in duration-200">
        <div className="p-6 text-center">
          <div className="w-12 h-12 bg-red-900/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-red-900/30">
            <FiAlertTriangle size={24} />
          </div>
          <h3 className="text-xl font-medium text-zinc-100 mb-2">Delete Chat</h3>
          <p className="text-zinc-400 text-sm">
            Are you sure you want to delete this conversation? This action cannot be undone.
          </p>
        </div>
        
        <div className="flex border-t border-zinc-800">
          <button 
            onClick={onCancel}
            className="flex-1 px-4 py-4 text-sm font-medium text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 transition-colors border-r border-zinc-800"
          >
            Cancel
          </button>
          <button 
            onClick={onConfirm}
            className="flex-1 px-4 py-4 text-sm font-medium text-red-500 hover:bg-red-900/10 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
