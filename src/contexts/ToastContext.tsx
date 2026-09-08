import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Info, XCircle } from 'lucide-react';

type ToastType = 'success' | 'info' | 'error';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

export type ToastOptions = {
  message: string;
  type?: ToastType;
  title?: string;
};

interface ToastContextType {
  addToast: (messageOrOptions: string | ToastOptions, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((messageOrOptions: string | ToastOptions, type: ToastType = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    let msg = '';
    let toastType: ToastType = type;

    if (typeof messageOrOptions === 'object' && messageOrOptions !== null) {
      msg = messageOrOptions.title 
        ? `${messageOrOptions.title}: ${messageOrOptions.message}`
        : messageOrOptions.message;
      if (messageOrOptions.type) {
        toastType = messageOrOptions.type;
      }
    } else {
      msg = String(messageOrOptions);
    }

    setToasts(prev => [...prev, { id, message: msg, type: toastType }]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 items-center pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-xl text-[var(--theme-fg)] px-4 py-3 rounded-2xl font-medium tracking-wide flex items-center gap-3 min-w-[280px] max-w-[400px]"
            >
              <div className={`p-1 rounded-full ${
                toast.type === 'success' ? 'bg-emerald-500/10 text-emerald-500' :
                toast.type === 'error' ? 'bg-red-500/10 text-red-500' :
                'bg-blue-500/10 text-blue-500'
              }`}>
                {toast.type === 'success' && <CheckCircle2 size={18} />}
                {toast.type === 'error' && <XCircle size={18} />}
                {toast.type === 'info' && <Info size={18} />}
              </div>
              <span className="text-sm flex-1">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
