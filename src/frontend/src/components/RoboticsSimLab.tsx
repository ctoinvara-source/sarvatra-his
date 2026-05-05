import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useState } from "react";

type SimStatus = "NOMINAL" | "WARNING" | "CRITICAL";

interface SimOutput {
  status: SimStatus;
  reach: number;
  torque: number;
  payload: number;
}

const STATUS_COLOR: Record<SimStatus, string> = {
  NOMINAL: "text-green-400",
  WARNING: "text-amber-400",
  CRITICAL: "text-red-400",
};

const STATUS_BG: Record<SimStatus, string> = {
  NOMINAL: "border-green-700 bg-green-950",
  WARNING: "border-amber-700 bg-amber-950",
  CRITICAL: "border-red-700 bg-red-950",
};

const inputCls =
  "w-full bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:border-orange-400";

type SimForm = {
  joint1: string;
  joint2: string;
  joint3: string;
  joint4: string;
  payload: string;
};

export function RoboticsSimLab() {
  const { actor } = useActor(createActor);
  const [simForm, setSimForm] = useState<SimForm>({
    joint1: "",
    joint2: "",
    joint3: "",
    joint4: "",
    payload: "",
  });
  const [result, setResult] = useState<SimOutput | null>(null);
  const [running, setRunning] = useState(false);

  async function runSim() {
    setRunning(true);
    const j1 = Number(simForm.joint1);
    const j2 = Number(simForm.joint2);
    const j3 = Number(simForm.joint3);
    const j4 = Number(simForm.joint4);
    const pl = Number(simForm.payload);

    const allInRange = [j1, j2, j3, j4].every((j) => j >= -180 && j <= 180);
    let status: SimStatus = "NOMINAL";
    if (!allInRange || pl >= 75) status = "CRITICAL";
    else if (pl >= 50) status = "WARNING";

    const reach = Math.sqrt(j1 ** 2 + j2 ** 2 + j3 ** 2 + j4 ** 2) * 10;
    const torque = pl * 9.81 * 0.5;
    setResult({ status, reach, torque, payload: pl });

    if (actor) {
      try {
        await actor.saveSimResult({
          id: Date.now().toString(),
          timestamp: BigInt(Date.now() * 1000000),
          department: "robotics",
          status,
          notes: `J1=${j1} J2=${j2} J3=${j3} J4=${j4} Payload=${pl}kg`,
          metric1Name: "Reach Estimate",
          metric1Value: reach,
          metric2Name: "Torque Load",
          metric2Value: torque,
          metric3Name: "Payload",
          metric3Value: pl,
        });
      } catch {
        // silent — result still shown
      }
    }
    setRunning(false);
  }

  const jointKeys = ["joint1", "joint2", "joint3", "joint4"] as const;

  return (
    <div
      className="rounded border border-gray-700 bg-gray-800 p-4 space-y-4"
      data-ocid="robotics.simlab.panel"
    >
      <p className="text-xs font-mono text-orange-400 tracking-widest uppercase">
        \uD83D\uDD2C Simulation Lab \u2014 Robotics
      </p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {jointKeys.map((jk, i) => (
          <div key={jk} className="space-y-1">
            <label
              htmlFor={`sim-${jk}`}
              className="text-xs font-mono text-orange-400"
            >
              Joint {i + 1} (\u00b0)
            </label>
            <input
              id={`sim-${jk}`}
              type="number"
              placeholder="0"
              value={simForm[jk]}
              onChange={(e) =>
                setSimForm((p) => ({ ...p, [jk]: e.target.value }))
              }
              className={inputCls}
              data-ocid={`robotics.sim_${jk}.input`}
            />
          </div>
        ))}
        <div className="space-y-1">
          <label
            htmlFor="sim-payload"
            className="text-xs font-mono text-orange-400"
          >
            Payload (kg)
          </label>
          <input
            id="sim-payload"
            type="number"
            placeholder="0"
            value={simForm.payload}
            onChange={(e) =>
              setSimForm((p) => ({ ...p, payload: e.target.value }))
            }
            className={inputCls}
            data-ocid="robotics.sim_payload.input"
          />
        </div>
      </div>
      <button
        type="button"
        onClick={runSim}
        disabled={running}
        className="px-4 py-1.5 rounded bg-cyan-600 text-white text-xs font-mono tracking-widest hover:bg-cyan-500 transition-colors disabled:opacity-50"
        data-ocid="robotics.sim_run.button"
      >
        {running ? "RUNNING..." : "\u25B6 RUN SIMULATION"}
      </button>

      {result && (
        <div
          className={`rounded border p-3 space-y-2 ${STATUS_BG[result.status]}`}
          data-ocid="robotics.sim_result.panel"
        >
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-gray-400">STATUS:</span>
            <span
              className={`text-xs font-mono font-bold tracking-widest ${STATUS_COLOR[result.status]}`}
            >
              {result.status}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <p className="text-xs font-mono text-gray-400">REACH ESTIMATE</p>
              <p className="text-sm font-mono font-bold text-foreground">
                {result.reach.toFixed(1)}{" "}
                <span className="text-xs font-normal text-gray-400">mm</span>
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-gray-400">TORQUE LOAD</p>
              <p className="text-sm font-mono font-bold text-foreground">
                {result.torque.toFixed(2)}{" "}
                <span className="text-xs font-normal text-gray-400">
                  N\u00b7m
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs font-mono text-gray-400">PAYLOAD</p>
              <p className="text-sm font-mono font-bold text-foreground">
                {result.payload}{" "}
                <span className="text-xs font-normal text-gray-400">kg</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
