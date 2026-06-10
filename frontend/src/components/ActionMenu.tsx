import { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Eye, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

interface ActionMenuProps {
  assetId: number;
  assetName: string;
}

const deleteAsset = async (id: number) => {
  await axios.delete(`http://localhost:8000/api/v1/assets/${id}`);
};

const ActionMenu = ({ assetId, assetName }: ActionMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  // Close on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isOpen]);

  // Auto-dismiss toast
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(t);
    }
  }, [toast]);

  const deleteMutation = useMutation({
    mutationFn: () => deleteAsset(assetId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assets'] });
      setShowConfirm(false);
      setIsOpen(false);
      setToast({ message: `"${assetName}" deleted successfully.`, type: 'success' });
    },
    onError: () => {
      setShowConfirm(false);
      setToast({ message: `Failed to delete "${assetName}". Try again.`, type: 'error' });
    },
  });

  const handleViewDetails = () => {
    setIsOpen(false);
    setToast({ message: `Viewing details for "${assetName}".`, type: 'success' });
  };

  const handleEdit = () => {
    setIsOpen(false);
    setToast({ message: `Edit panel for "${assetName}" — coming soon.`, type: 'success' });
  };

  return (
    <div className="relative inline-block" ref={menuRef}>
      {/* Trigger */}
      <button
        id={`action-menu-${assetId}`}
        onClick={() => setIsOpen((v) => !v)}
        className="text-muted hover:text-white hover:bg-white/10 transition-all rounded-md p-1"
        aria-label="Open action menu"
      >
        <MoreHorizontal size={18} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-1 w-44 bg-surface border border-border rounded-lg shadow-xl z-50 overflow-hidden animate-in">
          <button
            onClick={handleViewDetails}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors text-left"
          >
            <Eye size={14} />
            View Details
          </button>
          <button
            onClick={handleEdit}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted hover:text-white hover:bg-white/5 transition-colors text-left"
          >
            <Pencil size={14} />
            Edit
          </button>
          <div className="border-t border-border/50" />
          <button
            onClick={() => { setShowConfirm(true); setIsOpen(false); }}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-danger hover:bg-danger/10 transition-colors text-left"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-background/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-xl shadow-2xl w-full max-w-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-danger/15 flex items-center justify-center">
                <AlertTriangle size={18} className="text-danger" />
              </div>
              <div>
                <h3 className="font-semibold text-white text-sm">Confirm Deletion</h3>
                <p className="text-xs text-muted mt-0.5">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-sm text-muted mb-5">
              Are you sure you want to delete <span className="text-white font-medium">"{assetName}"</span>?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-medium text-muted border border-border hover:text-white hover:border-muted/50 transition-all"
              >
                Cancel
              </button>
              <button
                id={`confirm-delete-${assetId}`}
                onClick={() => deleteMutation.mutate()}
                disabled={deleteMutation.isPending}
                className="flex-1 px-4 py-2 rounded-lg text-sm font-medium bg-danger hover:bg-danger/90 text-white transition-all disabled:opacity-60"
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg shadow-xl text-sm font-medium flex items-center gap-2 animate-in border ${
            toast.type === 'success'
              ? 'bg-surface border-accent/30 text-white'
              : 'bg-surface border-danger/30 text-danger'
          }`}
        >
          {toast.type === 'success' ? (
            <span className="w-2 h-2 rounded-full bg-accent" />
          ) : (
            <AlertTriangle size={14} />
          )}
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default ActionMenu;
