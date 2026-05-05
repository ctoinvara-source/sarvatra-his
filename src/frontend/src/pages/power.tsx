import { type PowerData, createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";

function Field({
  id,
  label,
  value,
  onChange,
  type = "number",
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  options?: string[];
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-mono mb-1"
        style={{ color: SAFFRON }}
      >
        {label}
      </label>
      {options ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
          data-ocid={`power.${id}.select`}
        >
          <option value="">Select...</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          step="any"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 placeholder:text-muted-foreground focus:outline-none"
          data-ocid={`power.${id}.input`}
        />
      )}
    </div>
  );
}

type SimResult = {
  netBalance: number;
  batteryStatus: string;
  thermalStatus: string;
} | null;

export default function PowerPage() {
  const { actor } = useActor(createActor);

  // Data Entry
  const [solar, setSolar] = useState("");
  const [draw, setDraw] = useState("");
  const [battery, setBattery] = useState("");
  const [temp, setTemp] = useState("");
  const [cooling, setCooling] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  // Simulation
  const [simSolar, setSimSolar] = useState("");
  const [simDraw, setSimDraw] = useState("");
  const [simTemp, setSimTemp] = useState("");
  const [simResult, setSimResult] = useState<SimResult>(null);

  const { data: entries = [], refetch } = useQuery<PowerData[]>({
    queryKey: ["powerData"],
    queryFn: async () => (actor ? actor.getPowerData() : []),
    enabled: !!actor,
  });

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.savePowerData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1_000_000),
        solarInput: Number(solar),
        powerLoad: Number(draw),
        batteryCharge: Number(battery),
        temperature: Number(temp),
        coolingMode: cooling,
      });
      setSolar("");
      setDraw("");
      setBattery("");
      setTemp("");
      setCooling("");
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
    const s = Number(simSolar);
    const d = Number(simDraw);
    const t = Number(simTemp);
    const netBalance = s - d;
    const batteryStatus = netBalance > 0 ? "Charging" : "Discharging";
    const thermalStatus = t < 60 ? "Normal" : "Warning — Temp High";
    setSimResult({ netBalance, batteryStatus, thermalStatus });
  }

  const sorted = [...entries]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8" data-ocid="power.page">
      {/* Header */}
      <div className="border-b pb-4" style={{ borderColor: `${SAFFRON}44` }}>
        <p className="text-xs font-mono mb-1" style={{ color: SAFFRON }}>
          ISRO · DEPT
        </p>
        <h1
          className="text-2xl font-display font-bold tracking-widest"
          style={{ color: SAFFRON }}
        >
          POWER &amp; THERMAL MANAGEMENT
        </h1>
        <p className="text-xs font-mono text-muted-foreground mt-1">
          Student Prototype — Data Entry &amp; Simulation Lab
        </p>
      </div>

      {/* Data Entry */}
      <section data-ocid="power.data_entry.section">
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
          <Field
            id="solar"
            label="Solar Input (W)"
            value={solar}
            onChange={setSolar}
          />
          <Field
            id="draw"
            label="Power Draw (W)"
            value={draw}
            onChange={setDraw}
          />
          <Field
            id="battery"
            label="Battery Charge (%)"
            value={battery}
            onChange={setBattery}
          />
          <Field
            id="temp"
            label="Temperature (°C)"
            value={temp}
            onChange={setTemp}
          />
          <Field
            id="cooling"
            label="Cooling Mode"
            value={cooling}
            onChange={setCooling}
            options={["Active", "Passive", "Emergency"]}
          />
          <div className="flex items-end gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border disabled:opacity-40"
              style={{
                background: `${SAFFRON}22`,
                borderColor: `${SAFFRON}88`,
                color: SAFFRON,
              }}
              data-ocid="power.data_entry.submit_button"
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
              data-ocid="power.data_entry.table"
            >
              <thead>
                <tr style={{ borderBottom: `1px solid ${SAFFRON}33` }}>
                  {[
                    "Time",
                    "Solar (W)",
                    "Draw (W)",
                    "Battery (%)",
                    "Temp (°C)",
                    "Cooling",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 pr-4 font-semibold"
                      style={{ color: SAFFRON }}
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
                    data-ocid={`power.data_entry.item.${i + 1}`}
                  >
                    <td className="py-1.5 pr-4 text-muted-foreground">
                      {new Date(
                        Number(e.timestamp) / 1_000_000,
                      ).toLocaleTimeString()}
                    </td>
                    <td className="py-1.5 pr-4">{e.solarInput}</td>
                    <td className="py-1.5 pr-4">{e.powerLoad}</td>
                    <td className="py-1.5 pr-4">{e.batteryCharge}</td>
                    <td className="py-1.5 pr-4">{e.temperature}</td>
                    <td className="py-1.5 pr-4">{e.coolingMode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {entries.length === 0 && (
          <p
            className="text-xs font-mono text-muted-foreground mt-3"
            data-ocid="power.data_entry.empty_state"
          >
            No entries yet — submit your first reading above.
          </p>
        )}
      </section>

      {/* Simulation Lab */}
      <section data-ocid="power.sim_lab.section">
        <h2
          className="text-sm font-mono font-bold tracking-widest uppercase mb-4"
          style={{ color: CYAN }}
        >
          2 · Simulation Lab
        </h2>
        <form
          onSubmit={handleRunSim}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4"
        >
          <div>
            <label
              htmlFor="sim-solar"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Solar Input (W)
            </label>
            <input
              id="sim-solar"
              type="number"
              step="any"
              value={simSolar}
              onChange={(e) => setSimSolar(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="power.sim_lab.solar.input"
            />
          </div>
          <div>
            <label
              htmlFor="sim-pdraw"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Power Draw (W)
            </label>
            <input
              id="sim-pdraw"
              type="number"
              step="any"
              value={simDraw}
              onChange={(e) => setSimDraw(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="power.sim_lab.draw.input"
            />
          </div>
          <div>
            <label
              htmlFor="sim-ptemp"
              className="block text-xs font-mono mb-1"
              style={{ color: SAFFRON }}
            >
              Temperature (°C)
            </label>
            <input
              id="sim-ptemp"
              type="number"
              step="any"
              value={simTemp}
              onChange={(e) => setSimTemp(e.target.value)}
              required
              className="w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none"
              data-ocid="power.sim_lab.temp.input"
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border"
              style={{
                background: `${CYAN}22`,
                borderColor: `${CYAN}88`,
                color: CYAN,
              }}
              data-ocid="power.sim_lab.run_button"
            >
              RUN SIMULATION
            </button>
          </div>
        </form>

        {simResult && (
          <div
            className="rounded border p-4"
            style={{ borderColor: `${CYAN}55`, background: `${CYAN}08` }}
            data-ocid="power.sim_lab.result.panel"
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
                  [
                    "Net Power Balance",
                    `${simResult.netBalance > 0 ? "+" : ""}${simResult.netBalance.toFixed(1)} W`,
                  ],
                  ["Battery Status", simResult.batteryStatus],
                  ["Thermal Status", simResult.thermalStatus],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-border/20">
                    <td className="py-2 pr-6 text-muted-foreground w-48">
                      {k}
                    </td>
                    <td
                      className="py-2 font-bold"
                      style={{
                        color:
                          v.includes("Warning") || v === "Discharging"
                            ? SAFFRON
                            : "#22c55e",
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
