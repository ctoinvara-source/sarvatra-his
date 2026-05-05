import { type CommunicationsData, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";

type SimResult = {
  linkQuality: string;
  effectiveThroughput: number;
  status: string;
} | null;

export default function CommunicationsPage() {
  const { actor } = useActor(createActor);

  // Data Entry
  const [uplink, setUplink] = useState("");
  const [downlink, setDownlink] = useState("");
  const [signal, setSignal] = useState("");
  const [dataRate, setDataRate] = useState("");
  const [encryption, setEncryption] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  // Simulation
  const [simSignal, setSimSignal] = useState("");
  const [simDataRate, setSimDataRate] = useState("");
  const [simResult, setSimResult] = useState<SimResult>(null);

  const { data: entries = [], refetch } = useQuery<CommunicationsData[]>({
    queryKey: ["communicationsData"],
    queryFn: async () => (actor ? actor.getCommunicationsData() : []),
    enabled: !!actor,
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveCommunicationsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1_000_000),
        uplinkFreq: Number(uplink),
        downlinkFreq: Number(downlink),
        signalStrength: Number(signal),
        dataRate: Number(dataRate),
        encryptionStatus: encryption,
      });
      setUplink("");
      setDownlink("");
      setSignal("");
      setDataRate("");
      setEncryption("");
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
    const s = Number(simSignal);
    const d = Number(simDataRate);
    const linkQuality = s > 70 ? "Good" : "Poor";
    const effectiveThroughput = Number(((d * s) / 100).toFixed(2));
    const status = s > 70 ? "Active" : "Degraded";
    setSimResult({ linkQuality, effectiveThroughput, status });
  }

  const sorted = [...entries]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);
  const dataFields = [
    { id: "uplink", label: "Uplink Freq (MHz)", value: uplink, set: setUplink },
    {
      id: "downlink",
      label: "Downlink Freq (MHz)",
      value: downlink,
      set: setDownlink,
    },
    {
      id: "signal",
      label: "Signal Strength (%)",
      value: signal,
      set: setSignal,
    },
    {
      id: "dataRate",
      label: "Data Rate (Mbps)",
      value: dataRate,
      set: setDataRate,
    },
  ];

  return (
    <div
      className="p-6 max-w-4xl mx-auto space-y-8"
      data-ocid="communications.page"
    >
      {/* Header */}
      <div className="border-b pb-4" style={{ borderColor: `${CYAN}44` }}>
        <p className="text-xs font-mono mb-1" style={{ color: CYAN }}>
          ISRO · DEPT
        </p>
        <h1
          className="text-2xl font-display font-bold tracking-widest"
          style={{ color: CYAN }}
        >
          COMMUNICATIONS &amp; DATA
        </h1>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          Student Prototype — Data Entry &amp; Simulation Lab
        </p>
      </div>

      {/* Data Entry */}
      <section data-ocid="communications.data_entry.section">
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
                data-ocid={`communications.${id}.input`}
              />
            </div>
          ))}
          <div>
            <label
              htmlFor="encryption"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Encryption
            </label>
            <select
              id="encryption"
              value={encryption}
              onChange={(e) => setEncryption(e.target.value)}
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="communications.encryption.select"
            >
              <option value="">Select...</option>
              {["AES-256", "RSA-2048", "None"].map((o) => (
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
              data-ocid="communications.data_entry.submit_button"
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
              data-ocid="communications.data_entry.table"
            >
              <thead>
                <tr style={{ borderBottom: `1px solid ${CYAN}33` }}>
                  {[
                    "Time",
                    "Uplink (MHz)",
                    "Downlink (MHz)",
                    "Signal (%)",
                    "Data Rate (Mbps)",
                    "Encryption",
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
                    data-ocid={`communications.data_entry.item.${i + 1}`}
                  >
                    <td className="py-1.5 pr-4 text-muted-foreground">
                      {new Date(
                        Number(e.timestamp) / 1_000_000,
                      ).toLocaleTimeString()}
                    </td>
                    <td className="py-1.5 pr-4">{e.uplinkFreq}</td>
                    <td className="py-1.5 pr-4">{e.downlinkFreq}</td>
                    <td className="py-1.5 pr-4">{e.signalStrength}</td>
                    <td className="py-1.5 pr-4">{e.dataRate}</td>
                    <td className="py-1.5 pr-4">{e.encryptionStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {entries.length === 0 && (
          <p
            className="text-xs font-mono text-muted-foreground mt-3"
            data-ocid="communications.data_entry.empty_state"
          >
            No entries yet — submit your first reading above.
          </p>
        )}
      </section>

      {/* Simulation Lab */}
      <section data-ocid="communications.sim_lab.section">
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
              htmlFor="sim-signal"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Signal Strength (%)
            </label>
            <input
              id="sim-signal"
              type="number"
              step="any"
              min="0"
              max="100"
              value={simSignal}
              onChange={(e) => setSimSignal(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="communications.sim_lab.signal.input"
            />
          </div>
          <div>
            <label
              htmlFor="sim-datarate"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Data Rate (Mbps)
            </label>
            <input
              id="sim-datarate"
              type="number"
              step="any"
              value={simDataRate}
              onChange={(e) => setSimDataRate(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="communications.sim_lab.datarate.input"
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
              data-ocid="communications.sim_lab.run_button"
            >
              RUN SIMULATION
            </button>
          </div>
        </form>

        {simResult && (
          <div
            className="rounded border p-4"
            style={{ borderColor: `${CYAN}55`, background: `${CYAN}08` }}
            data-ocid="communications.sim_lab.result.panel"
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
                  ["Link Quality", simResult.linkQuality],
                  [
                    "Effective Throughput",
                    `${simResult.effectiveThroughput} Mbps`,
                  ],
                  ["Status", simResult.status],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-border/20">
                    <td className="py-2 pr-6 text-muted-foreground w-48">
                      {k}
                    </td>
                    <td
                      className="py-2 font-bold"
                      style={{
                        color:
                          simResult.status === "Active" ? "#22c55e" : SAFFRON,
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
