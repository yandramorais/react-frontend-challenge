import { useToastStore } from '@/shared/stores/toastStore';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const config = {
  success: { cls: 'bg-emerald-600 text-white', Icon: CheckCircle },
  error:   { cls: 'bg-red-600 text-white',     Icon: AlertCircle },
  info:    { cls: 'bg-violet-600 text-white',  Icon: Info },
} as const;

export const Toaster = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      {toasts.map(toast => {
        const { cls, Icon } = config[toast.type];
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-fade-in ${cls}`}
          >
            <Icon size={16} className="flex-shrink-0" />
            <span className="flex-1">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 opacity-70 hover:opacity-100 transition-opacity"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
