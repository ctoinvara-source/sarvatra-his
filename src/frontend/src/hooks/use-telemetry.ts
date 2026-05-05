import { createActor } from "@/backend";
import type { Department, TelemetryPoint } from "@/backend";
import { useAuthStore } from "@/stores/auth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

// Simulated telemetry for demo mode (when backend returns empty)
function generateSimulatedTelemetry(
  metric: string,
  points = 20,
): TelemetryPoint[] {
  const baseValues: Record<string, number> = {
    altitude: 408,
    velocity: 7.66,
    temperature: 22,
    power: 84,
    battery: 92,
    signal: 98,
    cpu: 67,
    memory: 45,
    pressure: 101.3,
    heading: 270,
  };
  const base = baseValues[metric] ?? 50;
  const now = BigInt(Date.now()) * BigInt(1_000_000);

  return Array.from({ length: points }, (_, i) => ({
    metric,
    value: base + (Math.random() - 0.5) * base * 0.1,
    unit: getMetricUnit(metric),
    timestamp: now - BigInt(i) * BigInt(30_000_000_000),
  })).reverse();
}

function getMetricUnit(metric: string): string {
  const units: Record<string, string> = {
    altitude: "km",
    velocity: "km/s",
    temperature: "°C",
    power: "W",
    battery: "%",
    signal: "%",
    cpu: "%",
    memory: "%",
    pressure: "kPa",
    heading: "°",
  };
  return units[metric] ?? "units";
}

export function useTelemetry(department: Department, metric: string) {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);

  return useQuery<TelemetryPoint[]>({
    queryKey: ["telemetry", department, metric, sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return generateSimulatedTelemetry(metric);
      const data = await actor.getTelemetry(sessionId, department, metric);
      return data.length > 0 ? data : generateSimulatedTelemetry(metric);
    },
    enabled: !isFetching,
    refetchInterval: 30_000,
    staleTime: 25_000,
  });
}

export function useMultiTelemetry(department: Department, metrics: string[]) {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);

  return useQuery<Record<string, TelemetryPoint[]>>({
    queryKey: ["telemetry-multi", department, metrics.join(","), sessionId],
    queryFn: async () => {
      const result: Record<string, TelemetryPoint[]> = {};
      for (const metric of metrics) {
        if (actor && sessionId) {
          const data = await actor.getTelemetry(sessionId, department, metric);
          result[metric] =
            data.length > 0 ? data : generateSimulatedTelemetry(metric);
        } else {
          result[metric] = generateSimulatedTelemetry(metric);
        }
      }
      return result;
    },
    enabled: !isFetching,
    refetchInterval: 30_000,
    staleTime: 25_000,
  });
}
