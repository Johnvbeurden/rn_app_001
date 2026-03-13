import { createContext, ReactNode, useContext, useState } from "react";
import { series as initialSeries, Serie } from "../data/series";

type SeriesContextType = {
  series: Serie[];
  updateSerie: (updated: Serie) => void;
  addSerie: (serie: Serie) => void;
  deleteSerie: (name: string) => void;
  resetSeries: () => void;
};

const SeriesContext = createContext<SeriesContextType | null>(null);

export function SeriesProvider({ children }: { children: ReactNode }) {
  const [series, setSeries] = useState<Serie[]>(initialSeries);

  function updateSerie(updated: Serie) {
    setSeries((prev) =>
      prev.map((s) => (s.name === updated.name ? updated : s))
    );
  }

  function addSerie(serie: Serie) {
    setSeries((prev) => [...prev, serie]);
  }

  function deleteSerie(name: string) {
    setSeries((prev) => prev.filter((s) => s.name !== name));
  }

  function resetSeries() {
    setSeries(initialSeries);
  }

  return (
    <SeriesContext.Provider value={{ series, updateSerie, addSerie, deleteSerie, resetSeries }}>
      {children}
    </SeriesContext.Provider>
  );
}

export function useSeries() {
  const ctx = useContext(SeriesContext);
  if (!ctx) throw new Error("useSeries must be used within SeriesProvider");
  return ctx;
}
