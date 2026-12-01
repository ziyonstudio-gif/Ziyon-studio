import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { useEffect } from 'react';

interface ServiceDetailModalProps {
  open: boolean;
  onClose: () => void;
  serviceSlug: string | null;
  modalContent: {
    [key: string]: React.ComponentType<{ onClose: () => void; onContact: () => void }>;
  };
  onContact?: () => void;
}

export function ServiceDetailModal({ open, onClose, serviceSlug, modalContent, onContact }: ServiceDetailModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  const handleContact = () => {
    if (onContact) {
      onContact();
    }
  };

  const ModalContent = serviceSlug && modalContent[serviceSlug] ? modalContent[serviceSlug] : null;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="min-h-screen px-4 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3, type: 'spring', damping: 25 }}
                className="relative w-full max-w-5xl my-8"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute -top-4 -right-4 z-10 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center hover:bg-teal-400 transition-colors shadow-lg"
                >
                  <X className="h-6 w-6 text-black" />
                </button>

                {/* Content */}
                <div className="bg-gray-900 rounded-2xl border border-gray-800 max-h-[85vh] overflow-y-auto">
                  {ModalContent && <ModalContent onClose={onClose} onContact={handleContact} />}
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}