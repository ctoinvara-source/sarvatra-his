import { type AIData, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";

type SimResult = {
  performanceScore: number;
  grade: string;
  recommendation: string;
} | null;

export default function AISoftwarePage() {
  const { actor } = useActor(createActor);

  // Data Entry
  const [modelName, setModelName] = useState("");
  const [accuracy, setAccuracy] = useState("");
  const [latency, setLatency] = useState("");
  const [datasetSize, setDatasetSize] = useState("");
  const [pipelineStatus, setPipelineStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  // Simulation
  const [simAccuracy, setSimAccuracy] = useState("");
  const [simLatency, setSimLatency] = useState("");
  const [simResult, setSimResult] = useState<SimResult>(null);

  const { data: entries = [], refetch } = useQuery<AIData[]>({
    queryKey: ["aiData"],
    queryFn: async () => (actor ? actor.getAIData() : []),
    enabled: !!actor,
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveAIData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1_000_000),
        modelName,
        accuracy: Number(accuracy),
        inferenceLatency: Number(latency),
        datasetSize: BigInt(datasetSize || "0"),
        pipelineStatus,
      });
      setModelName("");
      setAccuracy("");
      setLatency("");
      setDatasetSize("");
      setPipelineStatus("");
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
    const a = Number(simAccuracy);
    const l = Number(simLatency);
    const rawScore = (a / 100) * (1000 / Math.max(l, 1)) * 10;
    const performanceScore = Math.min(100, Number(rawScore.toFixed(1)));
    const grade =
      performanceScore > 80
        ? "Excellent"
        : performanceScore >= 60
          ? "Good"
          : "Needs Improvement";
    const recommendation =
      performanceScore > 80
        ? "Model is performing well — ready for deployment."
        : performanceScore >= 60
          ? "Consider fine-tuning for better latency."
          : "Retrain with more data or optimize architecture.";
    setSimResult({ performanceScore, grade, recommendation });
  }

  const sorted = [...entries]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8" data-ocid="ai.page">
      {/* Header */}
      <div className="border-b pb-4" style={{ borderColor: `${CYAN}44` }}>
        <p className="text-xs font-mono mb-1" style={{ color: CYAN }}>
          ISRO · DEPT
        </p>
        <h1
          className="text-2xl font-display font-bold tracking-widest"
          style={{ color: CYAN }}
        >
          AI &amp; SOFTWARE SYSTEMS
        </h1>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          Student Prototype — Data Entry &amp; Simulation Lab
        </p>
      </div>

      {/* Data Entry */}
      <section data-ocid="ai.data_entry.section">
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
          <div className="sm:col-span-2 md:col-span-1">
            <label
              htmlFor="modelName"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Model Name
            </label>
            <input
              id="modelName"
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="ai.modelName.input"
            />
          </div>
          {[
            {
              id: "accuracy",
              label: "Accuracy (%)",
              value: accuracy,
              set: setAccuracy,
            },
            {
              id: "latency",
              label: "Latency (ms)",
              value: latency,
              set: setLatency,
            },
            {
              id: "datasetSize",
              label: "Dataset Size (records)",
              value: datasetSize,
              set: setDatasetSize,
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
                data-ocid={`ai.${id}.input`}
              />
            </div>
          ))}
          <div>
            <label
              htmlFor="pipelineStatus"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Pipeline Status
            </label>
            <select
              id="pipelineStatus"
              value={pipelineStatus}
              onChange={(e) => setPipelineStatus(e.target.value)}
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="ai.pipelineStatus.select"
            >
              <option value="">Select...</option>
              {["Active", "Training", "Idle"].map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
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
              data-ocid="ai.data_entry.submit_button"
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
              data-ocid="ai.data_entry.table"
            >
              <thead>
                <tr style={{ borderBottom: `1px solid ${CYAN}33` }}>
                  {[
                    "Time",
                    "Model",
                    "Accuracy (%)",
                    "Latency (ms)",
                    "Dataset Size",
                    "Pipeline",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 pr-4 font-semibold"
                      style={{ color: CYAN }}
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
                    data-ocid={`ai.data_entry.item.${i + 1}`}
                  >
                    <td className="py-1.5 pr-4 text-muted-foreground">
                      {new Date(
                        Number(e.timestamp) / 1_000_000,
                      ).toLocaleTimeString()}
                    </td>
                    <td className="py-1.5 pr-4">{e.modelName}</td>
                    <td className="py-1.5 pr-4">{e.accuracy}</td>
                    <td className="py-1.5 pr-4">{e.inferenceLatency}</td>
                    <td className="py-1.5 pr-4">{String(e.datasetSize)}</td>
                    <td className="py-1.5 pr-4">{e.pipelineStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {entries.length === 0 && (
          <p
            className="text-xs font-mono text-muted-foreground mt-3"
            data-ocid="ai.data_entry.empty_state"
          >
            No entries yet — submit your first reading above.
          </p>
        )}
      </section>

      {/* Simulation Lab */}
      <section data-ocid="ai.sim_lab.section">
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
              htmlFor="sim-accuracy"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Accuracy (%)
            </label>
            <input
              id="sim-accuracy"
              type="number"
              step="any"
              min="0"
              max="100"
              value={simAccuracy}
              onChange={(e) => setSimAccuracy(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="ai.sim_lab.accuracy.input"
            />
          </div>
          <div>
            <label
              htmlFor="sim-latency"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Latency (ms)
            </label>
            <input
              id="sim-latency"
              type="number"
              step="any"
              value={simLatency}
              onChange={(e) => setSimLatency(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="ai.sim_lab.latency.input"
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
              data-ocid="ai.sim_lab.run_button"
            >
              RUN SIMULATION
            </button>
          </div>
        </form>

        {simResult && (
          <div
            className="rounded border p-4"
            style={{ borderColor: `${CYAN}55`, background: `${CYAN}08` }}
            data-ocid="ai.sim_lab.result.panel"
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
                  ["Performance Score", `${simResult.performanceScore} / 100`],
                  ["Grade", simResult.grade],
                  ["Recommendation", simResult.recommendation],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-border/20">
                    <td className="py-2 pr-6 text-muted-foreground align-top w-44">
                      {k}
                    </td>
                    <td
                      className="py-2 font-bold"
                      style={{
                        color:
                          simResult.grade === "Excellent"
                            ? "#22c55e"
                            : simResult.grade === "Good"
                              ? CYAN
                              : SAFFRON,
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
