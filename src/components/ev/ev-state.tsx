import { createContext, useContext, useState, type ReactNode } from "react";
import { INITIAL_DESTINATION } from "@/lib/ev";
function useVehicleState() {
  const [driver, setDriver] = useState(22);
  const [passenger, setPassenger] = useState(22);
  const [fan, setFan] = useState(3);
  const [ac, setAc] = useState(true);
  const [auto, setAuto] = useState(true);
  const [defrost, setDefrost] = useState(false);
  const [recirculation, setRecirculation] = useState(true);
  const [saving, setSaving] = useState(false);
  const [destination, setDestination] = useState(INITIAL_DESTINATION);
  return {
    driver,
    setDriver,
    passenger,
    setPassenger,
    fan,
    setFan,
    ac,
    setAc,
    auto,
    setAuto,
    defrost,
    setDefrost,
    recirculation,
    setRecirculation,
    saving,
    setSaving,
    destination,
    setDestination,
  };
}
const VehicleContext = createContext<ReturnType<typeof useVehicleState> | null>(null);
export function VehicleProvider({ children }: { children: ReactNode }) {
  const state = useVehicleState();
  return <VehicleContext.Provider value={state}>{children}</VehicleContext.Provider>;
}
export function useVehicle() {
  const state = useContext(VehicleContext);
  if (!state) throw new Error("VehicleProvider is required");
  return state;
}
