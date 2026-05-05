const VEHICLE_PROFILES = {
  PSLV: {
    stageBurnTimes: [110, 148, 120, 425],
    stageThrusts: [4430, 725, 240, 7.3],
    stageMasses: [138e3, 41500, 7500, 1900],
    pitchProgram: (t) => {
      if (t < 20) return 90 - t * 0.5;
      if (t < 110) return 80 - (t - 20) * 0.6;
      if (t < 250) return 25 - (t - 110) * 0.1;
      return 5;
    }
  },
  GSLV: {
    stageBurnTimes: [100, 140, 190, 0],
    stageThrusts: [7400, 840, 73, 0],
    stageMasses: [2e5, 48e3, 12500, 0],
    pitchProgram: (t) => {
      if (t < 20) return 90 - t * 0.4;
      if (t < 100) return 82 - (t - 20) * 0.65;
      if (t < 240) return 30 - (t - 100) * 0.12;
      return 12;
    }
  },
  "RLV-TD": {
    stageBurnTimes: [91, 0, 0, 0],
    stageThrusts: [200, 0, 0, 0],
    stageMasses: [1e4, 0, 0, 0],
    pitchProgram: (t) => {
      if (t < 15) return 90;
      if (t < 91) return 90 - (t - 15) * 0.7;
      if (t < 150) return 40 + (t - 91) * 0.5;
      return 60;
    }
  },
  ROVER: {
    stageBurnTimes: [0, 0, 0, 0],
    stageThrusts: [5, 0, 0, 0],
    stageMasses: [0, 0, 0, 0],
    pitchProgram: () => 0
  }
};
function degToRad(d) {
  return d * Math.PI / 180;
}
function radToDeg(r) {
  return r * 180 / Math.PI;
}
function simulate6DTrajectory(params, steps = 1e3, dt = 1) {
  const profile = VEHICLE_PROFILES[params.vehicleType];
  const points = [];
  let x = 0;
  let y = 0;
  let z = 0;
  let vx = 0;
  let vy = 0;
  let vz = 0;
  let roll = 0;
  const launchAzRad = degToRad(params.azimuth);
  const windAzRad = degToRad(params.windAzimuth);
  const windVx = params.windSpeed * Math.sin(windAzRad);
  const windVy = params.windSpeed * Math.cos(windAzRad);
  let currentMass = params.mass;
  let stageIdx = 0;
  let stageTime = 0;
  const G = 6674e-14;
  const M_EARTH = 5972e21;
  const R_EARTH = 6371;
  for (let i = 0; i < steps; i++) {
    const t = i * dt;
    const altKm = z;
    const r = (R_EARTH + altKm) * 1e3;
    const g = G * M_EARTH / (r * r);
    const stageBurn = profile.stageBurnTimes[stageIdx] ?? 0;
    const thrust_kN = stageIdx < profile.stageThrusts.length && stageTime < stageBurn ? profile.stageThrusts[stageIdx] : 0;
    const thrust_N = thrust_kN * 1e3;
    const rho = 1.225 * Math.exp(-altKm / 8.5);
    const speed = Math.sqrt(vx * vx + vy * vy + vz * vz);
    const dragForce = 0.5 * params.drag * rho * speed * speed * 10;
    const pitchDeg = profile.pitchProgram(t);
    const pitchRad = degToRad(pitchDeg);
    roll += dt * 0.05 * Math.sin(t * 0.1);
    const yawDeg = radToDeg(Math.atan2(windVx * 0.1, Math.max(speed, 1)));
    const sinAz = Math.sin(launchAzRad);
    const cosAz = Math.cos(launchAzRad);
    const tx = thrust_N * Math.cos(pitchRad) * sinAz;
    const ty = thrust_N * Math.cos(pitchRad) * cosAz;
    const tz = thrust_N * Math.sin(pitchRad);
    const dxDrag = speed > 0 ? -(vx / speed) * dragForce : 0;
    const dyDrag = speed > 0 ? -(vy / speed) * dragForce : 0;
    const dzDrag = speed > 0 ? -(vz / speed) * dragForce : 0;
    const ax = (tx + dxDrag + windVx * rho * 0.01) / currentMass;
    const ay = (ty + dyDrag + windVy * rho * 0.01) / currentMass;
    const az = (tz + dzDrag) / currentMass - g;
    vx += ax * dt;
    vy += ay * dt;
    vz += az * dt;
    x += vx * dt / 1e3;
    y += vy * dt / 1e3;
    z += vz * dt / 1e3;
    const propellantRate = stageIdx < profile.stageMasses.length ? profile.stageMasses[stageIdx] / Math.max(stageBurn, 1) : 0;
    currentMass = Math.max(currentMass - propellantRate * dt, 1);
    stageTime += dt;
    if (stageTime >= stageBurn && stageIdx < profile.stageBurnTimes.length - 1) {
      stageIdx++;
      stageTime = 0;
    }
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
      speed: totalSpeed
    });
  }
  return points;
}
function detectCollisionRisks(trajectory) {
  const zones = [];
  let zoneStart = null;
  let currentLevel = null;
  function classify(pt) {
    if (pt.altitude < 0.1 && pt.time > 5) return "critical";
    if (pt.speed > 7500) return "high";
    if (pt.speed > 4e3) return "medium";
    if (Math.abs(pt.pitch) > 85) return "low";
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
          reason: riskReason(currentLevel)
        });
      }
      zoneStart = pt.time;
      currentLevel = level;
    } else if (!level && currentLevel) {
      zones.push({
        startTime: zoneStart,
        endTime: pt.time,
        riskLevel: currentLevel,
        reason: riskReason(currentLevel)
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
      reason: riskReason(currentLevel)
    });
  }
  return zones;
}
function riskReason(level) {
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
export {
  detectCollisionRisks as d,
  simulate6DTrajectory as s
};
