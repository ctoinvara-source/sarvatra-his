import { type RoboticsData, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";

type SimResult = {
  reachDistance: number;
  stabilityIndex: number;
  status: string;
} | null;

export default function RoboticsPage() {
  const { actor } = useActor(createActor);

  // Data Entry
  const [j1, setJ1] = useState("");
  const [j2, setJ2] = useState("");
  const [j3, setJ3] = useState("");
  const [j4, setJ4] = useState("");
  const [payload, setPayload] = useState("");
  const [effX, setEffX] = useState("");
  const [effY, setEffY] = useState("");
  const [effZ, setEffZ] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  // Simulation
  const [simJ1, setSimJ1] = useState("");
  const [simJ2, setSimJ2] = useState("");
  const [simJ3, setSimJ3] = useState("");
  const [simJ4, setSimJ4] = useState("");
  const [simResult, setSimResult] = useState<SimResult>(null);

  const { data: entries = [], refetch } = useQuery<RoboticsData[]>({
    queryKey: ["roboticsData"],
    queryFn: async () => (actor ? actor.getRoboticsData() : []),
    enabled: !!actor,
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveRoboticsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1_000_000),
        joint1: Number(j1),
        joint2: Number(j2),
        joint3: Number(j3),
        joint4: Number(j4),
        payload: Number(payload),
        endEffectorX: Number(effX),
        endEffectorY: Number(effY),
        endEffectorZ: Number(effZ),
      });
      setJ1("");
      setJ2("");
      setJ3("");
      setJ4("");
      setPayload("");
      setEffX("");
      setEffY("");
      setEffZ("");
      setSaveMsg("✓ Saved successfully");
      refetch();
    } catch {
      setSaveMsg("✗ Save failed");
    } finally {
      setSaving(false);
      setTimeout(() => setSaveMsg(""), 4000);
    }
  }

  function handleRunSim(e: React.FormEvent) {
    e.preventDefault();
    const angles = [Number(simJ1), Number(simJ2), Number(simJ3), Number(simJ4)];
    const avg = angles.reduce((a, b) => a + b, 0) / 4;
    const maxDev = Math.max(...angles.map((a) => Math.abs(a - avg)));
    const reachDistance = Number(((avg / 90) * 2.4).toFixed(2));
    const stabilityIndex = Math.max(0, Math.round(100 - maxDev));
    const status = stabilityIndex >= 70 ? "Stable" : "Unstable";
    setSimResult({ reachDistance, stabilityIndex, status });
  }

  const sorted = [...entries]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);
  const dataFields = [
    { id: "j1", label: "Joint 1 Angle (°)", value: j1, set: setJ1 },
    { id: "j2", label: "Joint 2 Angle (°)", value: j2, set: setJ2 },
    { id: "j3", label: "Joint 3 Angle (°)", value: j3, set: setJ3 },
    { id: "j4", label: "Joint 4 Angle (°)", value: j4, set: setJ4 },
    { id: "payload", label: "Payload (kg)", value: payload, set: setPayload },
    { id: "effX", label: "End Effector X (m)", value: effX, set: setEffX },
    { id: "effY", label: "End Effector Y (m)", value: effY, set: setEffY },
    { id: "effZ", label: "End Effector Z (m)", value: effZ, set: setEffZ },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8" data-ocid="robotics.page">
      {/* Header */}
      <div className="border-b pb-4" style={{ borderColor: `${GREEN}44` }}>
        <p className="text-xs font-mono mb-1" style={{ color: GREEN }}>
          ISRO · DEPT
        </p>
        <h1
          className="text-2xl font-display font-bold tracking-widest"
          style={{ color: GREEN }}
        >
          ROBOTICS &amp; CONTROL
        </h1>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          Student Prototype — Data Entry &amp; Simulation Lab
        </p>
      </div>

      {/* Data Entry */}
      <section data-ocid="robotics.data_entry.section">
        <h2
          className="text-sm font-mono font-bold tracking-widest uppercase mb-4"
          style={{ color: CYAN }}
        >
          1 · Data Entry
        </h2>
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
        >
          {dataFields.map(({ id, label, value, set }) => (
            <div key={id}>
              <label
                htmlFor={id}
                className="block text-xs font-mono mb-1"
                style={{ color: SAFFRON }}
              >
                {label}
              </label>
              <input
                id={id}
                type="number"
                step="any"
                value={value}
                onChange={(e) => set(e.target.value)}
                className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
                data-ocid={`robotics.${id}.input`}
              />
            </div>
          ))}
          <div className="col-span-full flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border disabled:opacity-40"
              style={{
                background: `${GREEN}22`,
                borderColor: `${GREEN}88`,
                color: GREEN,
              }}
              data-ocid="robotics.data_entry.submit_button"
            >
              {saving ? "SAVING..." : "SAVE"}
            </button>
            {saveMsg && (
              <span
                className="text-xs font-mono"
                style={{
                  color: saveMsg.startsWith("✓") ? "#22c55e" : "#ef4444",
                }}
              >
                {saveMsg}
              </span>
            )}
          </div>
        </form>

        {sorted.length > 0 && (
          <div className="mt-4 overflow-x-auto">
            <p className="text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase">
              Last 5 Entries
            </p>
            <table
              className="w-full text-xs font-mono border-collapse"
              data-ocid="robotics.data_entry.table"
            >
              <thead>
                <tr style={{ borderBottom: `1px solid ${GREEN}33` }}>
                  {[
                    "Time",
                    "J1",
                    "J2",
                    "J3",
                    "J4",
                    "Payload (kg)",
                    "X",
                    "Y",
                    "Z",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 pr-4 font-semibold"
                      style={{ color: GREEN }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sorted.map((e, i) => (
                  <tr
                    key={e.id}
                    className="border-b border-border/30"
                    data-ocid={`robotics.data_entry.item.${i + 1}`}
                  >
                    <td className="py-1.5 pr-4 text-muted-foreground">
                      {new Date(
                        Number(e.timestamp) / 1_000_000,
                      ).toLocaleTimeString()}
                    </td>
                    <td className="py-1.5 pr-4">{e.joint1}</td>
                    <td className="py-1.5 pr-4">{e.joint2}</td>
                    <td className="py-1.5 pr-4">{e.joint3}</td>
                    <td className="py-1.5 pr-4">{e.joint4}</td>
                    <td className="py-1.5 pr-4">{e.payload}</td>
                    <td className="py-1.5 pr-4">{e.endEffectorX}</td>
                    <td className="py-1.5 pr-4">{e.endEffectorY}</td>
                    <td className="py-1.5 pr-4">{e.endEffectorZ}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {entries.length === 0 && (
          <p
            className="text-xs font-mono text-muted-foreground mt-3"
            data-ocid="robotics.data_entry.empty_state"
          >
            No entries yet — submit your first reading above.
          </p>
        )}
      </section>

      {/* Simulation Lab */}
      <section data-ocid="robotics.sim_lab.section">
        <h2
          className="text-sm font-mono font-bold tracking-widest uppercase mb-4"
          style={{ color: CYAN }}
        >
          2 · Simulation Lab
        </h2>
        <form
          onSubmit={handleRunSim}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4"
        >
          {[
            { label: "Joint 1 (°)", val: simJ1, set: setSimJ1, id: "j1" },
            { label: "Joint 2 (°)", val: simJ2, set: setSimJ2, id: "j2" },
            { label: "Joint 3 (°)", val: simJ3, set: setSimJ3, id: "j3" },
            { label: "Joint 4 (°)", val: simJ4, set: setSimJ4, id: "j4" },
          ].map(({ label, val, set, id }) => (
            <div key={id}>
              <label
                htmlFor={`sim-rob-${id}`}
                className="block text-xs font-mono mb-1"
                style={{ color: SAFFRON }}
              >
                {label}
              </label>
              <input
                id={`sim-rob-${id}`}
                type="number"
                step="any"
                value={val}
                onChange={(e) => set(e.target.value)}
                required
                className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
                data-ocid={`robotics.sim_lab.${id}.input`}
              />
            </div>
          ))}
          <div className="col-span-full">
            <button
              type="submit"
              className="px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border"
              style={{
                background: `${CYAN}22`,
                borderColor: `${CYAN}88`,
                color: CYAN,
              }}
              data-ocid="robotics.sim_lab.run_button"
            >
              RUN SIMULATION
            </button>
          </div>
        </form>

        {simResult && (
          <div
            className="rounded border p-4"
            style={{ borderColor: `${CYAN}55`, background: `${CYAN}08` }}
            data-ocid="robotics.sim_lab.result.panel"
          >
            <p
              className="text-xs font-mono font-bold tracking-widest uppercase mb-3"
              style={{ color: CYAN }}
            >
              Simulation Results
            </p>
            <table className="text-xs font-mono w-full max-w-sm">
              <tbody>
                {[
                  ["Reach Distance", `${simResult.reachDistance} m`],
                  ["Stability Index", `${simResult.stabilityIndex} / 100`],
                  ["Status", simResult.status],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-border/20">
                    <td className="py-2 pr-6 text-muted-foreground w-40">
                      {k}
                    </td>
                    <td
                      className="py-2 font-bold"
                      style={{
                        color:
                          simResult.status === "Stable" ? "#22c55e" : SAFFRON,
                      }}
                    >
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
