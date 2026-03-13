import { createContext, ReactNode, useContext, useState } from "react";

const initialStates = ["watching", "watched", "dropped", "planned"];

type StatesContextType = {
  states: string[];
  addState: (state: string) => void;
  deleteState: (state: string) => void;
};

const StatesContext = createContext<StatesContextType | null>(null);

export function StatesProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<string[]>(initialStates);

  function addState(state: string) {
    setStates((prev) => [...prev, state]);
  }

  function deleteState(state: string) {
    setStates((prev) => prev.filter((s) => s !== state));
  }

  return (
    <StatesContext.Provider value={{ states, addState, deleteState }}>
      {children}
    </StatesContext.Provider>
  );
}

export function useStates() {
  const ctx = useContext(StatesContext);
  if (!ctx) throw new Error("useStates must be used within StatesProvider");
  return ctx;
}
