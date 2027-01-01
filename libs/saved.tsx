import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

const Saved = createContext<{ ids: string[]; toggle: (id: string) => void }>({
  ids: [],
  toggle: () => {},
});
export const useSaved = () => useContext(Saved);
export function SavedProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(
        localStorage.getItem("nestar.saved.properties") ?? "[]",
      );
      if (Array.isArray(stored))
        setIds(
          stored.filter(
            (id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id),
          ),
        );
    } catch {
      /* Storage may be unavailable. */
    }
  }, []);
  function toggle(id: string) {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
    setIds(next);
    try {
      localStorage.setItem("nestar.saved.properties", JSON.stringify(next));
    } catch {
      /* Keep session state. */
    }
  }
  return <Saved.Provider value={{ ids, toggle }}>{children}</Saved.Provider>;
}
