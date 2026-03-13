export type Serie = {
  name: string;
  service: string;
  stars: number;
  state: string;
  genre: string;
};

export const GENRES = ["Drama", "Crime", "Sci-Fi", "Fantasy", "Animation"];

export const serviceColors: Record<string, { bg: string; text: string }> = {
  "Netflix":   { bg: "#E50914", text: "#fff" },
  "Disney+":   { bg: "#113CCF", text: "#fff" },
  "Apple TV+": { bg: "#000000", text: "#fff" },
  "HBO":       { bg: "#6A0DAD", text: "#fff" },
};

export const series: Serie[] = [
  { name: "Breaking Bad", service: "Netflix", stars: 5, state: "watched", genre: "Crime" },
  { name: "The Bear", service: "Disney+", stars: 4, state: "watching", genre: "Drama" },
  { name: "Severance", service: "Apple TV+", stars: 5, state: "watched", genre: "Sci-Fi" },
  { name: "House of the Dragon", service: "HBO", stars: 3, state: "dropped", genre: "Fantasy" },
  { name: "Arcane", service: "Netflix", stars: 5, state: "watching", genre: "Animation" },
];
