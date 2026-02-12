import { useEffect, useCallback } from 'react';
import { useAppStore, type ToastMessage } from '@/store/appStore';
import { CircleCheck } from 'lucide-react';

export default function ToastContainer() {
  const toastMessages = useAppStore((state) => state.toastMessages);

  return (
    <div className="fixed top-5 right-5 z-50 flex w-80 flex-col gap-3">
      {toastMessages.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

const ToastItem = ({ toast }: { toast: ToastMessage }) => {
  const hideToast = useAppStore((state) => state.hideToast);

  const closeHandler = useCallback(() => {
    hideToast(toast.id);
  }, [hideToast, toast.id]);

  useEffect(() => {
    const timer = setTimeout(closeHandler, 3000);
    return () => clearTimeout(timer);
  }, [closeHandler]);

  return (
    <div
      role="alert"
      className="animate-in fade-in slide-in-from-right-4 flex items-center gap-3 rounded-xl border border-zinc-100 bg-white p-4 shadow-2xl duration-[2000ms] ease-out"
    >
      {/* Icon */}
      <div className="flex size-5 items-center justify-center text-green-600">
        <CircleCheck size={20} />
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
