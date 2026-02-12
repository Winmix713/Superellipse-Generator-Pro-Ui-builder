import React, { useEffect, useState } from 'react';
import { Check, Info, X, AlertCircle } from 'lucide-react';
import { ToastMessage } from '../../types';
interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}
export function ToastContainer({
  toasts,
  onDismiss
}: ToastProps) {
  return <div className="fixed bottom-24 right-4 z-[200] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />)}
    </div>;
}
function ToastItem({
  toast,
  onDismiss



}: {toast: ToastMessage;onDismiss: (id: string) => void;}) {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(toast.id), 300);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);
  const icon = toast.type === 'success' ? <Check className="w-3.5 h-3.5" /> : toast.type === 'error' ? <AlertCircle className="w-3.5 h-3.5" /> : <Info className="w-3.5 h-3.5" />;
  const colors = toast.type === 'success' ? 'text-green-400 bg-green-500/10 border-green-500/20' : toast.type === 'error' ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-blue-400 bg-blue-500/10 border-blue-500/20';
  return <div className={`pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-lg border bg-neutral-900/95 backdrop-blur shadow-2xl transition-all duration-300 ${colors} ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>

      <div className="shrink-0">{icon}</div>
      <span className="text-xs font-medium text-neutral-200">{toast.text}</span>
      <button onClick={() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(toast.id), 300);
    }} className="shrink-0 p-0.5 rounded hover:bg-white/10 text-neutral-500 hover:text-neutral-300 transition-colors ml-1">

        <X className="w-3 h-3" />
      </button>
    </div>;
}