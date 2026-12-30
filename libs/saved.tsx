import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

const Saved = createContext<{ ids: number[]; toggle: (id: number) => void }>({
  ids: [],
  toggle: () => {},
});
export const useSaved = () => useContext(Saved);
export function SavedProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<number[]>([]);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(
        localStorage.getItem("nestar.saved") ?? "[]",
      );
      if (Array.isArray(stored)) setIds(stored.filter(Number.isInteger));
    } catch {
      /* Storage may be unavailable. */
    }
  }, []);
  function toggle(id: number) {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
    setIds(next);
    try {
      localStorage.setItem("nestar.saved", JSON.stringify(next));
    } catch {
      /* Keep session state. */
    }
  }
  return <Saved.Provider value={{ ids, toggle }}>{children}</Saved.Provider>;
}
