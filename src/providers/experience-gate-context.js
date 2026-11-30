import { createContext, useContext } from "react";

export const ExperienceGateContext = createContext(null);

export function useExperienceGate() {
  const context = useContext(ExperienceGateContext);

  if (!context) {
    throw new Error(
      "useExperienceGate must be used within an ExperienceGateProvider",
    );
  }

  return context;
}
