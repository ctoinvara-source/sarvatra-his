import { createActor } from "@/backend";
import type { NavigationData } from "@/backend";
import { simulate6DTrajectory } from "@/lib/trajectory-engine";
import { useActor } from "@caffeineai/core-infrastructure";
import { useState } from "react";

const FIELD_BASE =
  "w-full bg-[#0a0f1a] border border-[#1e3a5f] text-[#e0f0ff] rounded px-3 py-2 focus:outline-none focus:border-[#00D4FF] placeholder-[#3a5a7a]";
const LABEL_BASE =
  "block text-xs font-bold text-[#00D4FF] mb-1 tracking-widest uppercase";
const SECTION = "bg-[#060c18] border border-[#1e3a5f] rounded-lg p-6 mb-6";
const BTN =
  "px-6 py-2 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200";

type VehicleType = "PSLV" | "GSLV" | "RLV-TD";

interface SimResult {
  maxAltitude: number;
  flightTime: number;
  landingDistance: number;
  status: "NOMINAL" | "WARNING";
}

export default function NavigationPage() {
  const { actor } = useActor(createActor);

  // Data Entry state
  const [altitude, setAltitude] = useState("");
  const [velocity, setVelocity] = useState("");
  const [heading, setHeading] = useState("");
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [fuelLevel, setFuelLevel] = useState("");
  const [saveMsg, setSaveMsg] = useState("");
  const [saving, setSaving] = useState(false);

  // Sim Lab state
  const [vehicleType, setVehicleType] = useState<VehicleType>("PSLV");
  const [launchAngle, setLaunchAngle] = useState("85");
  const [initVelocity, setInitVelocity] = useState("450");
  const [simResult, setSimResult] = useState<SimResult | null>(null);
  const [running, setRunning] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const data: NavigationData = {
        id: `nav-${Date.now()}`,
        altitude: Number(altitude),
        velocity: Number(velocity),
        heading: Number(heading),
        latitude: Number(lat),
        longitude: Number(lon),
        fuelLevel: Number(fuelLevel),
        timestamp: BigInt(Date.now()),
      };
      await actor.saveNavigationData(data);
      setSaveMsg("Data saved successfully!");
    } catch {
      setSaveMsg("Error saving data. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleRunSim(e: React.FormEvent) {
    e.preventDefault();
    setRunning(true);
    setSimResult(null);
    setTimeout(() => {
      const points = simulate6DTrajectory({
        vehicleType,
        altitude: 600,
        velocity: Number(initVelocity),
        azimuth: Number(launchAngle),
        windSpeed: 8,
        windAzimuth: 45,
        mass:
          vehicleType === "PSLV"
            ? 320000
            : vehicleType === "GSLV"
              ? 415000
              : 10500,
        thrust:
          vehicleType === "PSLV" ? 4430 : vehicleType === "GSLV" ? 7400 : 200,
        drag: 0.3,
      });
      const maxAlt = Math.max(...points.map((p) => p.altitude));
      const flightTime = points[points.length - 1]?.time ?? 0;
      const last = points[points.length - 1];
      const landingDist = last
        ? Math.sqrt(last.x * last.x + last.y * last.y)
        : 0;
      setSimResult({
        maxAltitude: Math.round(maxAlt),
        flightTime: Math.round(flightTime),
        landingDistance: Math.round(landingDist),
        status: maxAlt > 100 ? "NOMINAL" : "WARNING",
      });
      setRunning(false);
    }, 600);
  }

  return (
    <div className="min-h-screen bg-[#030810] text-[#e0f0ff] p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-[0.2em] text-[#00D4FF] uppercase">
          Navigation &amp; Flight Dynamics
        </h1>
        <p className="text-xs text-[#4a7a9b] mt-1 tracking-wider">
          ISRO Mission Control — Navigation Department
        </p>
      </div>

      {/* Section 1 — Data Entry */}
      <div className={SECTION}>
        <h2 className="text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5">
          📡 Data Entry
        </h2>
        <form onSubmit={handleSave}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
            <div>
              <label htmlFor="nav-altitude" className={LABEL_BASE}>
                Altitude (km)
              </label>
              <input
                id="nav-altitude"
                data-ocid="nav.altitude.input"
                type="number"
                placeholder="e.g. 450"
                className={FIELD_BASE}
                value={altitude}
                onChange={(e) => setAltitude(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="nav-velocity" className={LABEL_BASE}>
                Velocity (km/s)
              </label>
              <input
                id="nav-velocity"
                data-ocid="nav.velocity.input"
                type="number"
                placeholder="e.g. 7.8"
                step="0.01"
                className={FIELD_BASE}
                value={velocity}
                onChange={(e) => setVelocity(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="nav-heading" className={LABEL_BASE}>
                Heading (°)
              </label>
              <input
                id="nav-heading"
                data-ocid="nav.heading.input"
                type="number"
                placeholder="e.g. 92"
                className={FIELD_BASE}
                value={heading}
                onChange={(e) => setHeading(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="nav-lat" className={LABEL_BASE}>
                Latitude (°)
              </label>
              <input
                id="nav-lat"
                data-ocid="nav.lat.input"
                type="number"
                placeholder="e.g. 13.7"
                step="0.0001"
                className={FIELD_BASE}
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="nav-lon" className={LABEL_BASE}>
                Longitude (°)
              </label>
              <input
                id="nav-lon"
                data-ocid="nav.lon.input"
                type="number"
                placeholder="e.g. 80.2"
                step="0.0001"
                className={FIELD_BASE}
                value={lon}
                onChange={(e) => setLon(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="nav-fuel" className={LABEL_BASE}>
                Fuel Level (%)
              </label>
              <input
                id="nav-fuel"
                data-ocid="nav.fuel.input"
                type="number"
                placeholder="e.g. 78"
                min="0"
                max="100"
                className={FIELD_BASE}
                value={fuelLevel}
                onChange={(e) => setFuelLevel(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              data-ocid="nav.save_button"
              type="submit"
              disabled={saving}
              className={`${BTN} bg-[#00D4FF] text-[#030810] hover:bg-[#00b8e0] disabled:opacity-50`}
            >
              {saving ? "Saving..." : "Save Data"}
            </button>
            {saveMsg && (
              <span
                className={`text-sm font-semibold ${saveMsg.includes("Error") ? "text-red-400" : "text-[#138808]"}`}
              >
                {saveMsg}
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Section 2 — Simulation Lab */}
      <div className={SECTION}>
        <h2 className="text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5">
          🚀 Simulation Lab — SITARA Mode
        </h2>
        <form onSubmit={handleRunSim}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            <div>
              <label htmlFor="nav-vehicle" className={LABEL_BASE}>
                Vehicle Type
              </label>
              <select
                id="nav-vehicle"
                data-ocid="nav.vehicle_type.select"
                className={FIELD_BASE}
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value as VehicleType)}
              >
                <option value="PSLV">PSLV</option>
                <option value="GSLV">GSLV</option>
                <option value="RLV-TD">RLV-TD</option>
              </select>
            </div>
            <div>
              <label htmlFor="nav-angle" className={LABEL_BASE}>
                Launch Angle (°)
              </label>
              <input
                id="nav-angle"
                data-ocid="nav.launch_angle.input"
                type="number"
                className={FIELD_BASE}
                value={launchAngle}
                onChange={(e) => setLaunchAngle(e.target.value)}
                min="0"
                max="90"
                required
              />
            </div>
            <div>
              <label htmlFor="nav-initv" className={LABEL_BASE}>
                Initial Velocity (m/s)
              </label>
              <input
                id="nav-initv"
                data-ocid="nav.init_velocity.input"
                type="number"
                className={FIELD_BASE}
                value={initVelocity}
                onChange={(e) => setInitVelocity(e.target.value)}
                min="0"
                required
              />
            </div>
          </div>
          <button
            data-ocid="nav.run_sim.button"
            type="submit"
            disabled={running}
            className={`${BTN} bg-[#FF9933] text-[#030810] hover:bg-[#e07700] disabled:opacity-50`}
          >
            {running ? "Running..." : "Run Sim"}
          </button>
        </form>

        {/* Results Table */}
        {simResult && (
          <div className="mt-6">
            <h3 className="text-xs font-bold tracking-widest text-[#00D4FF] uppercase mb-3">
              Simulation Results
            </h3>
            <div className="overflow-x-auto">
              <table
                className="w-full text-sm border-collapse"
                data-ocid="nav.sim_results.table"
              >
                <thead>
                  <tr className="border-b border-[#1e3a5f]">
                    <th className="text-left py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider">
                      Parameter
                    </th>
                    <th className="text-right py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#0e1f33]">
                    <td className="py-2 px-3 text-[#a0c4e0]">Max Altitude</td>
                    <td className="py-2 px-3 text-right font-mono text-[#e0f0ff]">
                      {simResult.maxAltitude} km
                    </td>
                  </tr>
                  <tr className="border-b border-[#0e1f33]">
                    <td className="py-2 px-3 text-[#a0c4e0]">Flight Time</td>
                    <td className="py-2 px-3 text-right font-mono text-[#e0f0ff]">
                      {simResult.flightTime} s
                    </td>
                  </tr>
                  <tr className="border-b border-[#0e1f33]">
                    <td className="py-2 px-3 text-[#a0c4e0]">
                      Landing Distance
                    </td>
                    <td className="py-2 px-3 text-right font-mono text-[#e0f0ff]">
                      {simResult.landingDistance} km
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-[#a0c4e0]">Status</td>
                    <td className="py-2 px-3 text-right">
                      <span
                        className={`font-bold tracking-wider text-xs px-2 py-1 rounded ${simResult.status === "NOMINAL" ? "bg-[#138808]/20 text-[#138808]" : "bg-[#FF9933]/20 text-[#FF9933]"}`}
                      >
                        {simResult.status}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center text-[10px] text-[#1e3a5f] tracking-widest mt-4">
        DEVELOPED BY INVARA GROUP OF INDUSTRIES
      </div>
    </div>
  );
}
