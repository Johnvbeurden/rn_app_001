import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { serviceColors } from "../data/series";

export type Service = {
  name: string;
  bg: string;
  text: string;
};

const initialServices: Service[] = Object.entries(serviceColors).map(
  ([name, { bg, text }]) => ({ name, bg, text })
);

type ServicesContextType = {
  services: Service[];
  serviceMap: Record<string, { bg: string; text: string }>;
  addService: (s: Service) => void;
  updateService: (s: Service) => void;
  deleteService: (name: string) => void;
};

const ServicesContext = createContext<ServicesContextType | null>(null);

export function ServicesProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<Service[]>(initialServices);

  const serviceMap = useMemo(
    () => Object.fromEntries(services.map((s) => [s.name, { bg: s.bg, text: s.text }])),
    [services]
  );

  function addService(s: Service) {
    setServices((prev) => [...prev, s]);
  }

  function updateService(updated: Service) {
    setServices((prev) => prev.map((s) => (s.name === updated.name ? updated : s)));
  }

  function deleteService(name: string) {
    setServices((prev) => prev.filter((s) => s.name !== name));
  }

  return (
    <ServicesContext.Provider value={{ services, serviceMap, addService, updateService, deleteService }}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error("useServices must be used within ServicesProvider");
  return ctx;
}
