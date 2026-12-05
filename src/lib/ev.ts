export const SAMPLE_BATTERY = 78;
export const INITIAL_DESTINATION = "Sarawak Cultural Village";
export function adjustTemperature(current: number, change: number) {
  return Math.min(30, Math.max(16, current + change));
}
export function sampleRoute(destination: string, saving = false) {
  const isDefault = destination.trim().toLowerCase() === INITIAL_DESTINATION.toLowerCase();
  const distance = isDefault ? 32.4 : 12.8 + destination.trim().length * 0.6;
  return {
    distance: Math.round(distance * 10) / 10,
    minutes: Math.round(distance * 1.25),
    remaining: SAMPLE_BATTERY - Math.ceil(distance * (saving ? 0.16 : 0.22)),
  };
}
