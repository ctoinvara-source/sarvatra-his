// SITARA Trajectory Simulation — simplified student prototype
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  type LaunchParams,
  type VehicleType,
  detectCollisionRisks,
  simulate6DTrajectory,
} from "@/lib/trajectory-engine";
import { useState } from "react";

const VEHICLE_DEFAULTS: Record<VehicleType, Partial<LaunchParams>> = {
  PSLV: { altitude: 600, mass: 295000, thrust: 4430, drag: 0.3 },
  GSLV: { altitude: 36000, mass: 414750, thrust: 7340, drag: 0.32 },
  "RLV-TD": { altitude: 70, mass: 11000, thrust: 740, drag: 0.28 },
  ROVER: { altitude: 10, mass: 1500, thrust: 0, drag: 0.4 },
};

interface SimResult {
  maxAltitude: number;
  landingDistance: number;
  flightTime: number;
  vehicle: VehicleType;
  riskLevel: string;
}

export default function TrajectorySimPage() {
  const [vehicle, setVehicle] = useState<VehicleType>("PSLV");
  const [launchAngle, setLaunchAngle] = useState("90");
  const [initVelocity, setInitVelocity] = useState("0");
  const [windBias, setWindBias] = useState("15");
  const [result, setResult] = useState<SimResult | null>(null);
  const [running, setRunning] = useState(false);

  function runSimulation() {
    setRunning(true);
    const defaults = VEHICLE_DEFAULTS[vehicle];
    const params: LaunchParams = {
      vehicleType: vehicle,
      altitude: defaults.altitude ?? 600,
      velocity: Number.parseFloat(initVelocity) || 0,
      azimuth: Number.parseFloat(launchAngle) || 90,
      windSpeed: Number.parseFloat(windBias) || 15,
      windAzimuth: 270,
      mass: defaults.mass ?? 295000,
      thrust: defaults.thrust ?? 4430,
      drag: defaults.drag ?? 0.3,
    };

    setTimeout(() => {
      const trajectory = simulate6DTrajectory(params);
      const risks = detectCollisionRisks(trajectory);

      const maxAlt = Math.max(...trajectory.map((p) => p.altitude));
      const last = trajectory[trajectory.length - 1];
      const landingDist = Math.sqrt(last.x ** 2 + last.y ** 2);
      const flightTime = last.time;

      const hasCritical = risks.some(
        (r) => r.riskLevel === "critical" || r.riskLevel === "high",
      );
      const hasMedium = risks.some((r) => r.riskLevel === "medium");
      const riskLevel = hasCritical
        ? "HIGH RISK"
        : hasMedium
          ? "MEDIUM RISK"
          : "LOW RISK";

      setResult({
        maxAltitude: maxAlt,
        landingDistance: landingDist,
        flightTime,
        vehicle,
        riskLevel,
      });
      setRunning(false);
    }, 600);
  }

  const riskColor =
    result?.riskLevel === "HIGH RISK"
      ? "#ff3333"
      : result?.riskLevel === "MEDIUM RISK"
        ? "#FF9933"
        : "#138808";

  return (
    <div
      style={{
        background: "#0A0E1A",
        minHeight: "100vh",
        color: "#E8EAF0",
        fontFamily: "monospace",
      }}
      className="p-6"
    >
      {/* Header */}
      <div className="mb-8">
        <h1
          style={{
            color: "#00D4FF",
            fontSize: "1.5rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          🛰 TRAJECTORY SIMULATION – SITARA MODE
        </h1>
        <p style={{ color: "#FF9933", fontSize: "0.8rem", marginTop: 4 }}>
          SARVATRA HIS · ISRO-inspired 6D Trajectory Prediction
        </p>
      </div>

      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
        style={{ maxWidth: 900 }}
      >
        {/* Input Form */}
        <Card
          style={{
            background: "#111827",
            border: "1px solid #1e3a5f",
            padding: 24,
          }}
        >
          <h2
            style={{
              color: "#00D4FF",
              fontWeight: 700,
              marginBottom: 20,
              fontSize: "0.9rem",
              letterSpacing: "0.08em",
            }}
          >
            LAUNCH PARAMETERS
          </h2>

          <div className="flex flex-col gap-5">
            {/* Vehicle Type */}
            <div>
              <Label
                style={{
                  color: "#FF9933",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                }}
              >
                VEHICLE TYPE
              </Label>
              <select
                data-ocid="trajectory.vehicle_select"
                value={vehicle}
                onChange={(e) => setVehicle(e.target.value as VehicleType)}
                style={{
                  marginTop: 6,
                  width: "100%",
                  background: "#0D1F35",
                  border: "1px solid #1e3a5f",
                  color: "#E8EAF0",
                  padding: "8px 12px",
                  borderRadius: 4,
                  fontFamily: "monospace",
                  fontSize: "0.9rem",
                }}
              >
                <option value="PSLV">
                  PSLV — Polar Satellite Launch Vehicle
                </option>
                <option value="GSLV">GSLV — Geosynchronous SLV</option>
                <option value="RLV-TD">RLV-TD — Reusable Launch Vehicle</option>
              </select>
            </div>

            {/* Launch Angle */}
            <div>
              <Label
                style={{
                  color: "#FF9933",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                }}
              >
                LAUNCH ANGLE (°)
              </Label>
              <input
                data-ocid="trajectory.launch_angle_input"
                type="number"
                value={launchAngle}
                onChange={(e) => setLaunchAngle(e.target.value)}
                min="0"
                max="180"
                style={{
                  marginTop: 6,
                  width: "100%",
                  background: "#0D1F35",
                  border: "1px solid #1e3a5f",
                  color: "#E8EAF0",
                  padding: "8px 12px",
                  borderRadius: 4,
                  fontFamily: "monospace",
                  fontSize: "0.9rem",
                }}
              />
            </div>

            {/* Initial Velocity */}
            <div>
              <Label
                style={{
                  color: "#FF9933",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                }}
              >
                INITIAL VELOCITY (m/s)
              </Label>
              <input
                data-ocid="trajectory.init_velocity_input"
                type="number"
                value={initVelocity}
                onChange={(e) => setInitVelocity(e.target.value)}
                min="0"
                style={{
                  marginTop: 6,
                  width: "100%",
                  background: "#0D1F35",
                  border: "1px solid #1e3a5f",
                  color: "#E8EAF0",
                  padding: "8px 12px",
                  borderRadius: 4,
                  fontFamily: "monospace",
                  fontSize: "0.9rem",
                }}
              />
            </div>

            {/* Wind Bias */}
            <div>
              <Label
                style={{
                  color: "#FF9933",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                }}
              >
                WIND BIAS (m/s)
              </Label>
              <input
                data-ocid="trajectory.wind_bias_input"
                type="number"
                value={windBias}
                onChange={(e) => setWindBias(e.target.value)}
                min="0"
                style={{
                  marginTop: 6,
                  width: "100%",
                  background: "#0D1F35",
                  border: "1px solid #1e3a5f",
                  color: "#E8EAF0",
                  padding: "8px 12px",
                  borderRadius: 4,
                  fontFamily: "monospace",
                  fontSize: "0.9rem",
                }}
              />
            </div>

            <Button
              data-ocid="trajectory.run_simulation_button"
              type="button"
              disabled={running}
              onClick={runSimulation}
              style={{
                background: running ? "#1e3a5f" : "#00D4FF",
                color: "#0A0E1A",
                fontWeight: 700,
                letterSpacing: "0.1em",
                fontSize: "0.85rem",
                border: "none",
                padding: "10px 0",
              }}
            >
              {running ? "⏳ RUNNING SIMULATION..." : "▶ RUN SIMULATION"}
            </Button>
          </div>
        </Card>

        {/* Results Table */}
        <Card
          style={{
            background: "#111827",
            border: "1px solid #1e3a5f",
            padding: 24,
          }}
        >
          <h2
            style={{
              color: "#00D4FF",
              fontWeight: 700,
              marginBottom: 20,
              fontSize: "0.9rem",
              letterSpacing: "0.08em",
            }}
          >
            SIMULATION RESULTS
          </h2>

          {!result ? (
            <div
              data-ocid="trajectory.empty_state"
              style={{
                color: "#4a6fa5",
                textAlign: "center",
                marginTop: 60,
                fontSize: "0.85rem",
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🛰</div>
              Enter parameters and press RUN SIMULATION
            </div>
          ) : (
            <div data-ocid="trajectory.results_table">
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontFamily: "monospace",
                }}
              >
                <thead>
                  <tr style={{ borderBottom: "1px solid #1e3a5f" }}>
                    <th
                      style={{
                        color: "#FF9933",
                        fontSize: "0.75rem",
                        letterSpacing: "0.1em",
                        padding: "8px 0",
                        textAlign: "left",
                      }}
                    >
                      PARAMETER
                    </th>
                    <th
                      style={{
                        color: "#FF9933",
                        fontSize: "0.75rem",
                        letterSpacing: "0.1em",
                        padding: "8px 0",
                        textAlign: "right",
                      }}
                    >
                      VALUE
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Vehicle", value: result.vehicle },
                    {
                      label: "Max Altitude",
                      value: `${result.maxAltitude.toFixed(1)} km`,
                    },
                    {
                      label: "Landing Distance",
                      value: `${result.landingDistance.toFixed(1)} km`,
                    },
                    {
                      label: "Flight Time",
                      value: `${Math.floor(result.flightTime / 60)}m ${Math.round(result.flightTime % 60)}s`,
                    },
                    {
                      label: "Risk Level",
                      value: result.riskLevel,
                      color: riskColor,
                    },
                  ].map((row, i) => (
                    <tr
                      key={row.label}
                      data-ocid={`trajectory.result_row.${i + 1}`}
                      style={{ borderBottom: "1px solid #0d1f35" }}
                    >
                      <td
                        style={{
                          padding: "10px 0",
                          color: "#8fa8cc",
                          fontSize: "0.85rem",
                        }}
                      >
                        {row.label}
                      </td>
                      <td
                        style={{
                          padding: "10px 0",
                          textAlign: "right",
                          color: row.color ?? "#E8EAF0",
                          fontWeight: row.color ? 700 : 400,
                          fontSize: "0.9rem",
                        }}
                      >
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div
                style={{
                  marginTop: 20,
                  padding: "12px 16px",
                  background: "#0D1F35",
                  borderRadius: 4,
                  borderLeft: `3px solid ${riskColor}`,
                  fontSize: "0.78rem",
                  color: "#8fa8cc",
                }}
              >
                ✅ SITARA 6D simulation complete. Data based on ISRO vehicle
                profiles (PSLV/GSLV/RLV-TD).
              </div>
            </div>
          )}
        </Card>
      </div>

      <p style={{ color: "#2a4a7f", fontSize: "0.7rem", marginTop: 32 }}>
        DEVELOPED BY INVARA GROUP OF INDUSTRIES
      </p>
    </div>
  );
}
