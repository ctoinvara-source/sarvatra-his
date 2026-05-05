// 6D Trajectory Simulation Engine — SITARA-inspired, browser TypeScript only

export type VehicleType = "PSLV" | "GSLV" | "RLV-TD" | "ROVER";

export interface TrajectoryPoint {
  time: number; // seconds from launch
  x: number; // downrange km
  y: number; // crossrange km
  z: number; // altitude km
  vx: number; // m/s downrange
  vy: number; // m/s crossrange
  vz: number; // m/s vertical
  pitch: number; // degrees
  yaw: number; // degrees
  roll: number; // degrees
  altitude: number; // km (same as z, convenience)
  speed: number; // total speed m/s
}

export interface LaunchParams {
  vehicleType: VehicleType;
  altitude: number; // target orbit altitude km
  velocity: number; // initial velocity m/s
  azimuth: number; // launch azimuth degrees (0=North)
  windSpeed: number; // wind speed m/s
  windAzimuth: number; // wind direction degrees
  mass: number; // vehicle mass kg
  thrust: number; // engine thrust kN
  drag: number; // drag coefficient
}

export interface RiskZone {
  startTime: number;
  endTime: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  reason: string;
}

// Vehicle-specific profiles based on ISRO mission data
const VEHICLE_PROFILES: Record<
  VehicleType,
  {
    stageBurnTimes: number[]; // seconds
    stageThrusts: number[]; // kN
    stageMasses: number[]; // kg (propellant)
    pitchProgram: (t: number) => number;
  }
> = {
  PSLV: {
    stageBurnTimes: [110, 148, 120, 425],
    stageThrusts: [4430, 725, 240, 7.3],
    stageMasses: [138000, 41500, 7500, 1900],
    pitchProgram: (t) => {
      if (t < 20) return 90 - t * 0.5; // vertical rise
      if (t < 110) return 80 - (t - 20) * 0.6; // gravity turn
      if (t < 250) return 25 - (t - 110) * 0.1;
      return 5;
    },
  },
  GSLV: {
    stageBurnTimes: [100, 140, 190, 0],
    stageThrusts: [7400, 840, 73, 0],
    stageMasses: [200000, 48000, 12500, 0],
    pitchProgram: (t) => {
      if (t < 20) return 90 - t * 0.4;
      if (t < 100) return 82 - (t - 20) * 0.65;
      if (t < 240) return 30 - (t - 100) * 0.12;
      return 12;
    },
  },
  "RLV-TD": {
    stageBurnTimes: [91, 0, 0, 0],
    stageThrusts: [200, 0, 0, 0],
    stageMasses: [10000, 0, 0, 0],
    pitchProgram: (t) => {
      if (t < 15) return 90;
      if (t < 91) return 90 - (t - 15) * 0.7;
      if (t < 150) return 40 + (t - 91) * 0.5; // re-entry pitch up
      return 60;
    },
  },
  ROVER: {
    stageBurnTimes: [0, 0, 0, 0],
    stageThrusts: [5, 0, 0, 0],
    stageMasses: [0, 0, 0, 0],
    pitchProgram: () => 0,
  },
};

function degToRad(d: number): number {
  return (d * Math.PI) / 180;
}
function radToDeg(r: number): number {
  return (r * 180) / Math.PI;
}

export function simulate6DTrajectory(
  params: LaunchParams,
  steps = 1000,
  dt = 1.0,
): TrajectoryPoint[] {
  const profile = VEHICLE_PROFILES[params.vehicleType];
  const points: TrajectoryPoint[] = [];

  let x = 0;
  let y = 0;
  let z = 0; // km
  let vx = 0;
  let vy = 0;
  let vz = 0; // m/s
  let roll = 0;
  const launchAzRad = degToRad(params.azimuth);
  const windAzRad = degToRad(params.windAzimuth);

  // Wind bias (Dr. Sivan's day-of-launch wind biasing)
  const windVx = params.windSpeed * Math.sin(windAzRad);
  const windVy = params.windSpeed * Math.cos(windAzRad);

  let currentMass = params.mass;
  let stageIdx = 0;
  let stageTime = 0;

  const G = 6.674e-11;
  const M_EARTH = 5.972e24;
  const R_EARTH = 6371.0; // km

  for (let i = 0; i < steps; i++) {
    const t = i * dt;
    const altKm = z;
    const r = (R_EARTH + altKm) * 1000; // metres
    const g = (G * M_EARTH) / (r * r); // m/s²

    // Current stage thrust
    const stageBurn = profile.stageBurnTimes[stageIdx] ?? 0;
    const thrust_kN =
      stageIdx < profile.stageThrusts.length && stageTime < stageBurn
        ? profile.stageThrusts[stageIdx]
        : 0;
    const thrust_N = thrust_kN * 1000;

    // Atmospheric density (exponential model)
    const rho = 1.225 * Math.exp(-altKm / 8.5); // kg/m³
    const speed = Math.sqrt(vx * vx + vy * vy + vz * vz);
    const dragForce = 0.5 * params.drag * rho * speed * speed * 10; // N, ref area=10m²

    // Pitch program
    const pitchDeg = profile.pitchProgram(t);
    const pitchRad = degToRad(pitchDeg);
    roll += dt * 0.05 * Math.sin(t * 0.1); // slight roll oscillation
    const yawDeg = radToDeg(Math.atan2(windVx * 0.1, Math.max(speed, 1))); // yaw induced by wind bias

    // Thrust vector
    const sinAz = Math.sin(launchAzRad);
    const cosAz = Math.cos(launchAzRad);
    const tx = thrust_N * Math.cos(pitchRad) * sinAz;
    const ty = thrust_N * Math.cos(pitchRad) * cosAz;
    const tz = thrust_N * Math.sin(pitchRad);

    // Drag deceleration
    const dxDrag = speed > 0 ? -(vx / speed) * dragForce : 0;
    const dyDrag = speed > 0 ? -(vy / speed) * dragForce : 0;
    const dzDrag = speed > 0 ? -(vz / speed) * dragForce : 0;

    // Wind perturbation
    const ax = (tx + dxDrag + windVx * rho * 0.01) / currentMass;
    const ay = (ty + dyDrag + windVy * rho * 0.01) / currentMass;
    const az = (tz + dzDrag) / currentMass - g;

    // Euler integration
    vx += ax * dt;
    vy += ay * dt;
    vz += az * dt;
    x += (vx * dt) / 1000;
    y += (vy * dt) / 1000;
    z += (vz * dt) / 1000;

    // Mass depletion
    const propellantRate =
      stageIdx < profile.stageMasses.length
        ? profile.stageMasses[stageIdx] / Math.max(stageBurn, 1)
        : 0;
    currentMass = Math.max(currentMass - propellantRate * dt, 1);

    // Stage separation
    stageTime += dt;
    if (
      stageTime >= stageBurn &&
      stageIdx < profile.stageBurnTimes.length - 1
    ) {
      stageIdx++;
      stageTime = 0;
    }

    // Clip altitude at ground
    if (z < 0) {
      z = 0;
      vz = Math.abs(vz) * 0.1;
    }

    const totalSpeed = Math.sqrt(vx * vx + vy * vy + vz * vz);
    points.push({
      time: t,
      x,
      y,
      z,
      vx,
      vy,
      vz,
      pitch: pitchDeg,
      yaw: yawDeg,
      roll: roll % 360,
      altitude: z,
      speed: totalSpeed,
    });
  }

  return points;
}

export function detectCollisionRisks(
  trajectory: TrajectoryPoint[],
): RiskZone[] {
  const zones: RiskZone[] = [];
  let zoneStart: number | null = null;
  let currentLevel: RiskZone["riskLevel"] | null = null;

  function classify(pt: TrajectoryPoint): RiskZone["riskLevel"] | null {
    if (pt.altitude < 0.1 && pt.time > 5) return "critical"; // impact
    if (pt.speed > 7500) return "high"; // hypersonic heating
    if (pt.speed > 4000) return "medium"; // max-Q region
    if (Math.abs(pt.pitch) > 85) return "low"; // steep angle
    return null;
  }

  for (const pt of trajectory) {
    const level = classify(pt);
    if (level && level !== currentLevel) {
      if (zoneStart !== null && currentLevel) {
        zones.push({
          startTime: zoneStart,
          endTime: pt.time,
          riskLevel: currentLevel,
          reason: riskReason(currentLevel),
        });
      }
      zoneStart = pt.time;
      currentLevel = level;
    } else if (!level && currentLevel) {
      zones.push({
        startTime: zoneStart!,
        endTime: pt.time,
        riskLevel: currentLevel,
        reason: riskReason(currentLevel),
      });
      zoneStart = null;
      currentLevel = null;
    }
  }
  if (zoneStart !== null && currentLevel) {
    const last = trajectory[trajectory.length - 1];
    zones.push({
      startTime: zoneStart,
      endTime: last.time,
      riskLevel: currentLevel,
      reason: riskReason(currentLevel),
    });
  }
  return zones;
}

function riskReason(level: RiskZone["riskLevel"]): string {
  switch (level) {
    case "critical":
      return "Trajectory intercepts terrain — impact risk";
    case "high":
      return "Hypersonic velocity — aerothermal heating risk";
    case "medium":
      return "Max-Q dynamic pressure region — structural load risk";
    case "low":
      return "Steep pitch angle — off-nominal attitude";
  }
}

export function suggestOptimizedTrajectory(params: LaunchParams): LaunchParams {
  // Heuristic optimization: adjust azimuth, wind bias compensation
  const optWindAzimuth = (params.windAzimuth + 180) % 360;
  const optAzimuth = params.azimuth + (params.windSpeed > 30 ? 2 : 0);
  const optThrust = Math.min(params.thrust * 1.05, params.thrust + 50);
  return {
    ...params,
    azimuth: optAzimuth,
    windAzimuth: optWindAzimuth,
    thrust: optThrust,
  };
}
