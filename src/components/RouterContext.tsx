import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, X } from "lucide-react";

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
  showToast: (message: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith("http://") || to.startsWith("https://")) {
      return;
    }

    const [rawPath, hash] = to.split("#");
    const targetPath = rawPath || "/";

    if (targetPath !== window.location.pathname) {
      window.history.pushState({}, "", to);
      setPathname(targetPath);
    } else if (hash) {
      window.history.replaceState({}, "", to);
    }

    if (hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 60);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate, showToast }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 bg-ink-900 text-paper-50 border border-amber-400/50 px-4 py-3 rounded-lg shadow-xl text-sm font-medium max-w-[90vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="알림 닫기"
            className="ml-1 text-paper-200 hover:text-paper-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </RouterContext.Provider>
  );
}

export function useAppRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error("useAppRouter must be used inside RouterProvider");
  }
  return ctx;
}

export function AppLink({
  href,
  children,
  className = "",
  onClick,
  id,
  "aria-label": ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
  "aria-label"?: string;
}) {
  const { navigate } = useAppRouter();
  return (
    <a
      id={id}
      href={href}
      aria-label={ariaLabel}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        onClick?.();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}
