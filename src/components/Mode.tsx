import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Mode = "light" | "dark";
export type ModePreference = Mode | "system";

interface ModeContextValue {
  /** The mode in effect. */
  mode: Mode;
  /** What the user chose. */
  preference: ModePreference;
  setPreference: (p: ModePreference) => void;
  toggle: () => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);
const STORAGE_KEY = "ds-mode";

const systemMode = (): Mode =>
  typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

/**
 * Sets data-mode on <html>, following the OS until the user picks a mode.
 * Add MODE_SCRIPT to <head> to avoid a flash before React loads.
 */
export function ModeProvider({ children, defaultPreference = "system" }: { children: ReactNode; defaultPreference?: ModePreference }) {
  const [preference, setPref] = useState<ModePreference>(() => {
    if (typeof window === "undefined") return defaultPreference;
    return (localStorage.getItem(STORAGE_KEY) as ModePreference | null) ?? defaultPreference;
  });
  const [system, setSystem] = useState<Mode>(systemMode);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const on = () => setSystem(mq.matches ? "dark" : "light");
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const mode: Mode = preference === "system" ? system : preference;

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
  }, [mode]);

  const setPreference = useCallback((p: ModePreference) => {
    setPref(p);
    if (p === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, p);
  }, []);

  const toggle = useCallback(() => setPreference(mode === "dark" ? "light" : "dark"), [mode, setPreference]);

  return <ModeContext.Provider value={{ mode, preference, setPreference, toggle }}>{children}</ModeContext.Provider>;
}

export function useMode(): ModeContextValue {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used inside <ModeProvider>");
  return ctx;
}

/** Inline this in <head> (before CSS paints) so the right mode applies on first paint. */
export const MODE_SCRIPT = `(function(){try{var p=localStorage.getItem("${STORAGE_KEY}");var m=p==="light"||p==="dark"?p:(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.mode=m}catch(e){}})();`;
