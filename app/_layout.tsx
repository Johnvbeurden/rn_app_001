import { Stack } from "expo-router";
import { GenresProvider } from "../context/GenresContext";
import { SeriesProvider } from "../context/SeriesContext";
import { ServicesProvider } from "../context/ServicesContext";
import { StatesProvider } from "../context/StatesContext";

export default function RootLayout() {
  return (
    <ServicesProvider>
      <GenresProvider>
        <StatesProvider>
          <SeriesProvider>
            <Stack />
          </SeriesProvider>
        </StatesProvider>
      </GenresProvider>
    </ServicesProvider>
  );
}
