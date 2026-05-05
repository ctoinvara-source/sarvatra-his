import { type SystemsData, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";

type SimResult = {
  load: number;
  status: string;
  recommendation: string;
} | null;

export default function SystemsPage() {
  const { actor } = useActor(createActor);

  // Data Entry
  const [cpu, setCpu] = useState("");
  const [mem, setMem] = useState("");
  const [power, setPower] = useState("");
  const [version, setVersion] = useState("");
  const [checksum, setChecksum] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  // Simulation
  const [simCpu, setSimCpu] = useState("");
  const [simMem, setSimMem] = useState("");
  const [simResult, setSimResult] = useState<SimResult>(null);

  const { data: entries = [], refetch } = useQuery<SystemsData[]>({
    queryKey: ["systemsData"],
    queryFn: async () => (actor ? actor.getSystemsData() : []),
    enabled: !!actor,
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveSystemsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1_000_000),
        cpuLoad: Number(cpu),
        memoryUsage: Number(mem),
        powerBudget: Number(power),
        thermalLoad: 0,
        checksumValid: checksum.trim().length > 0,
      });
      setCpu("");
      setMem("");
      setPower("");
      setVersion("");
      setChecksum("");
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
    const c = Number(simCpu);
    const m = Number(simMem);
    const load = (c + m) / 2;
    const status = load < 70 ? "Optimal" : load <= 90 ? "Degraded" : "Critical";
    const recommendation =
      load < 70
        ? "System running efficiently — no action needed."
        : load <= 90
          ? "Consider reducing non-essential processes."
          : "Immediate intervention required — offload tasks.";
    setSimResult({ load, status, recommendation });
  }

  const sorted = [...entries]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8" data-ocid="systems.page">
      {/* Header */}
      <div className="border-b pb-4" style={{ borderColor: `${GREEN}44` }}>
        <p className="text-xs font-mono mb-1" style={{ color: GREEN }}>
          ISRO · DEPT
        </p>
        <h1
          className="text-2xl font-display font-bold tracking-widest"
          style={{ color: GREEN }}
        >
          SYSTEMS ENGINEERING
        </h1>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          Student Prototype — Data Entry &amp; Simulation Lab
        </p>
      </div>

      {/* Data Entry */}
      <section data-ocid="systems.data_entry.section">
        <h2
          className="text-sm font-mono font-bold tracking-widest uppercase mb-4"
          style={{ color: CYAN }}
        >
          1 · Data Entry
        </h2>
        <form
          onSubmit={handleSave}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
        >
          {[
            { id: "cpu", label: "CPU Usage (%)", value: cpu, set: setCpu },
            { id: "mem", label: "Memory Usage (%)", value: mem, set: setMem },
            {
              id: "power",
              label: "Power Budget (W)",
              value: power,
              set: setPower,
            },
          ].map(({ id, label, value, set }) => (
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
                data-ocid={`systems.${id}.input`}
              />
            </div>
          ))}
          <div>
            <label
              htmlFor="version"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              System Version
            </label>
            <input
              id="version"
              type="text"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="systems.version.input"
            />
          </div>
          <div>
            <label
              htmlFor="checksum"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Integration Checksum
            </label>
            <input
              id="checksum"
              type="text"
              value={checksum}
              onChange={(e) => setChecksum(e.target.value)}
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="systems.checksum.input"
            />
          </div>
          <div className="flex items-end gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border disabled:opacity-40"
              style={{
                background: `${GREEN}22`,
                borderColor: `${GREEN}88`,
                color: GREEN,
              }}
              data-ocid="systems.data_entry.submit_button"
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
              data-ocid="systems.data_entry.table"
            >
              <thead>
                <tr style={{ borderBottom: `1px solid ${GREEN}33` }}>
                  {[
                    "Time",
                    "CPU (%)",
                    "Memory (%)",
                    "Power Budget (W)",
                    "Checksum",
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
                    data-ocid={`systems.data_entry.item.${i + 1}`}
                  >
                    <td className="py-1.5 pr-4 text-muted-foreground">
                      {new Date(
                        Number(e.timestamp) / 1_000_000,
                      ).toLocaleTimeString()}
                    </td>
                    <td className="py-1.5 pr-4">{e.cpuLoad}</td>
                    <td className="py-1.5 pr-4">{e.memoryUsage}</td>
                    <td className="py-1.5 pr-4">{e.powerBudget}</td>
                    <td className="py-1.5 pr-4">
                      {e.checksumValid ? "Valid" : "Invalid"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {entries.length === 0 && (
          <p
            className="text-xs font-mono text-muted-foreground mt-3"
            data-ocid="systems.data_entry.empty_state"
          >
            No entries yet — submit your first reading above.
          </p>
        )}
      </section>

      {/* Simulation Lab */}
      <section data-ocid="systems.sim_lab.section">
        <h2
          className="text-sm font-mono font-bold tracking-widest uppercase mb-4"
          style={{ color: CYAN }}
        >
          2 · Simulation Lab
        </h2>
        <form
          onSubmit={handleRunSim}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4"
        >
          <div>
            <label
              htmlFor="sim-cpu"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              CPU Usage (%)
            </label>
            <input
              id="sim-cpu"
              type="number"
              step="any"
              min="0"
              max="100"
              value={simCpu}
              onChange={(e) => setSimCpu(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="systems.sim_lab.cpu.input"
            />
          </div>
          <div>
            <label
              htmlFor="sim-mem"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Memory Usage (%)
            </label>
            <input
              id="sim-mem"
              type="number"
              step="any"
              min="0"
              max="100"
              value={simMem}
              onChange={(e) => setSimMem(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="systems.sim_lab.mem.input"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border"
              style={{
                background: `${CYAN}22`,
                borderColor: `${CYAN}88`,
                color: CYAN,
              }}
              data-ocid="systems.sim_lab.run_button"
            >
              RUN SIMULATION
            </button>
          </div>
        </form>

        {simResult && (
          <div
            className="rounded border p-4"
            style={{ borderColor: `${CYAN}55`, background: `${CYAN}08` }}
            data-ocid="systems.sim_lab.result.panel"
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
                  ["System Load", `${simResult.load.toFixed(1)}%`],
                  ["Health Status", simResult.status],
                  ["Recommendation", simResult.recommendation],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-border/20">
                    <td className="py-2 pr-6 text-muted-foreground align-top w-40">
                      {k}
                    </td>
                    <td
                      className="py-2 font-bold"
                      style={{
                        color:
                          simResult.status === "Optimal"
                            ? "#22c55e"
                            : simResult.status === "Degraded"
                              ? SAFFRON
                              : "#ef4444",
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
