import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function normalizeRoute(pathname: string): string {
  const withoutBase = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  const trimmed = withoutBase.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function buildHref(route: string, hash?: string): string {
  const normalized = route === "/" ? "/" : route.startsWith("/") ? route : `/${route}`;
  const path = `${BASE}${normalized}`;
  return hash ? `${path}#${hash.replace(/^#/, "")}` : path;
}

type RouterContextValue = {
  route: string;
  navigate: (to: string, options?: { hash?: string; replace?: boolean }) => void;
};

const RouterContext = createContext<RouterContextValue | null>(null);

function scrollToHashOrTop(hash?: string) {
  if (hash) {
    const id = hash.replace(/^#/, "");
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));

  const navigate = useCallback((to: string, options?: { hash?: string; replace?: boolean }) => {
    const nextRoute = normalizeRoute(to);
    const nextHref = buildHref(nextRoute, options?.hash);
    if (options?.replace) {
      window.history.replaceState(null, "", nextHref);
    } else {
      window.history.pushState(null, "", nextHref);
    }
    setRoute(nextRoute);
    scrollToHashOrTop(options?.hash);
  }, []);

  useEffect(() => {
    function onPopState() {
      setRoute(normalizeRoute(window.location.pathname));
      scrollToHashOrTop(window.location.hash || undefined);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const value = useMemo(() => ({ route, navigate }), [route, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterContextValue {
  const context = useContext(RouterContext);
  if (!context) throw new Error("useRouter must be used within RouterProvider");
  return context;
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  hash?: string;
};

export function Link({ to, hash, onClick, target, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const href = buildHref(to, hash);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      (target && target !== "_self")
    ) {
      return;
    }
    event.preventDefault();
    navigate(to, { hash });
  }

  return <a {...rest} href={href} target={target} onClick={handleClick} />;
}
