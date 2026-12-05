import { describe, expect, it } from "vitest";
import { adjustTemperature, INITIAL_DESTINATION, SAMPLE_BATTERY, sampleRoute } from "@/lib/ev";
describe("Sample vehicle controls", () => {
  it("starts with the requested 78% sample battery", () => expect(SAMPLE_BATTERY).toBe(78));
  it("increases and decreases temperature", () => {
    expect(adjustTemperature(22, 1)).toBe(23);
    expect(adjustTemperature(22, -1)).toBe(21);
  });
  it("keeps cabin temperature within 16–30°C", () => {
    expect(adjustTemperature(30, 1)).toBe(30);
    expect(adjustTemperature(16, -1)).toBe(16);
  });
  it("calculates sample route distance, time and remaining battery", () =>
    expect(sampleRoute(INITIAL_DESTINATION)).toEqual({
      distance: 32.4,
      minutes: 41,
      remaining: 70,
    }));
  it("uses less battery in battery-saving mode", () =>
    expect(sampleRoute(INITIAL_DESTINATION, true).remaining).toBe(72));
  it("updates sample route estimates for a different destination", () =>
    expect(sampleRoute("Kuching Waterfront").distance).toBe(23.6));
});
