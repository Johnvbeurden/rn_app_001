import { createContext, ReactNode, useContext, useState } from "react";
import { GENRES as initialGenres } from "../data/series";

type GenresContextType = {
  genres: string[];
  addGenre: (genre: string) => void;
  deleteGenre: (genre: string) => void;
};

const GenresContext = createContext<GenresContextType | null>(null);

export function GenresProvider({ children }: { children: ReactNode }) {
  const [genres, setGenres] = useState<string[]>(initialGenres);

  function addGenre(genre: string) {
    setGenres((prev) => [...prev, genre]);
  }

  function deleteGenre(genre: string) {
    setGenres((prev) => prev.filter((g) => g !== genre));
  }

  return (
    <GenresContext.Provider value={{ genres, addGenre, deleteGenre }}>
      {children}
    </GenresContext.Provider>
  );
}

export function useGenres() {
  const ctx = useContext(GenresContext);
  if (!ctx) throw new Error("useGenres must be used within GenresProvider");
  return ctx;
}
