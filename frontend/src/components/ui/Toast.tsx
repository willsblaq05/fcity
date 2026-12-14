import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { Check, Info, X, AlertTriangle } from 'lucide-react';
import { cn } from '../../lib/cn';
import { usePresence } from './Overlay';

export type ToastTone = 'neutral' | 'success' | 'error';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: ToastTone;
  /** Optional single action, e.g. "Undo". */
  action?: { label: string; onClick: () => void };
  /** 0 keeps it until dismissed. Defaults to 5000ms. */
  duration?: number;
}

interface ToastRecord extends ToastOptions {
  id: string;
}

interface ToastApi {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/**
 * Toast host.
 *
 * Scoped to a provider rather than a global singleton so the pattern is
 * explicit at the call site and the demo stays free of module-level mutable
 * state. Queue is capped — a runaway loop should not bury the page.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback((options: ToastOptions) => {
    const id = `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((current) => [...current.slice(-3), { ...options, id }]);
    return id;
  }, []);

  const api = useMemo<ToastApi>(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

/** Throws rather than failing silently — a missing provider is a bug, not a fallback. */
export function useToast(): ToastApi {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within <ToastProvider>');
  return context;
}

function ToastViewport({ toasts, onDismiss }: { toasts: ToastRecord[]; onDismiss: (id: string) => void }) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[var(--z-toast)] flex flex-col items-stretch gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[22rem]"
    >
      {toasts.map((item) => (
        <ToastItem key={item.id} record={item} onDismiss={onDismiss} />
      ))}
    </div>,
    document.body,
  );
}

const toneStyles: Record<ToastTone, { wrap: string; icon: ReactNode }> = {
  neutral: {
    wrap: 'border-border bg-surface text-text',
    icon: <Info className="size-4 shrink-0 text-text-subtle" aria-hidden="true" />,
  },
  success: {
    wrap: 'border-[#cfe0d4] bg-[#f2f7f3] text-text',
    icon: <Check className="size-4 shrink-0 text-success" aria-hidden="true" />,
  },
  error: {
    wrap: 'border-[#eed3cb] bg-[#fbf1ee] text-text',
    icon: <AlertTriangle className="size-4 shrink-0 text-danger" aria-hidden="true" />,
  },
};

function ToastItem({ record, onDismiss }: { record: ToastRecord; onDismiss: (id: string) => void }) {
  const { mounted, visible } = usePresence(true, 200);
  const [paused, setPaused] = useState(false);
  const remaining = useRef(record.duration ?? 5000);
  const startedAt = useRef(0);

  const tone = record.tone ?? 'neutral';

  useEffect(() => {
    if (paused || remaining.current <= 0) return;
    startedAt.current = Date.now();
    const timer = setTimeout(() => onDismiss(record.id), remaining.current);
    return () => {
      clearTimeout(timer);
      // Keep the remainder so hovering does not restart the countdown.
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [paused, record.id, onDismiss]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={cn(
        'pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-raised',
        'transition-[opacity,transform] duration-base ease-out-quint',
        visible ? 'translate-none opacity-100' : 'translate-y-2 opacity-0',
        !mounted && 'hidden',
        toneStyles[tone].wrap,
      )}
    >
      <span className="mt-0.5">{toneStyles[tone].icon}</span>

      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug font-medium">{record.title}</p>
        {record.description && (
          <p className="mt-0.5 text-sm leading-snug text-text-muted">{record.description}</p>
        )}

        {record.action && (
          <button
            type="button"
            onClick={() => {
              record.action?.onClick();
              onDismiss(record.id);
            }}
            className="mt-2 text-sm font-medium text-clay underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            {record.action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(record.id)}
        className="-mr-1 -mt-0.5 shrink-0 rounded-sm p-1 text-text-subtle transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <X className="size-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
