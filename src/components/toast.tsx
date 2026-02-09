import { useEffect } from 'react';
import { useAppStore, type ToastMessage } from '@/store/appStore';

export default function ToastContainer() {
  const { toastMessages } = useAppStore();

  return (
    <div className="fixed top-5 right-5 z-50 flex w-80 flex-col gap-3">
      {toastMessages.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

const ToastItem = ({ toast }: { toast: ToastMessage }) => {
  const { hideToast } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(closeHandler, 3000);
    return () => clearTimeout(timer);
  }, []);

  const closeHandler = () => {
    hideToast(toast.id);
  };
  return (
    <div
      role="alert"
      className="animate-in fade-in slide-in-from-right-4 flex items-center gap-3 rounded-xl border border-zinc-100 bg-white p-4 shadow-2xl"
    >
      {/* Icon */}
      <div className="flex size-5 items-center justify-center rounded-full bg-emerald-500">
        <svg className="size-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <span className="text-sm font-medium text-zinc-800">{toast.message}</span>

      <button
        onClick={closeHandler}
        className="ml-2 text-zinc-400 transition-colors hover:text-zinc-600"
        aria-label="Close"
      >
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
};
