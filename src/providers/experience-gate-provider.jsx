import { useMemo, useState } from "react";
import { ExperienceGateContext } from "@/providers/experience-gate-context";

export function ExperienceGateProvider({ children }) {
  const [contactUnlocked, setContactUnlocked] = useState(false);
  const value = useMemo(
    () => ({ contactUnlocked, setContactUnlocked }),
    [contactUnlocked],
  );

  return (
    <ExperienceGateContext.Provider value={value}>
      {children}
    </ExperienceGateContext.Provider>
  );
}
