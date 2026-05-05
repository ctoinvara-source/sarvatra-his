import type { CommunicationsData, SimResult } from "@/backend";
import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Database, FlaskConical } from "lucide-react";
import { useState } from "react";

// ---------- Data Entry Section ----------
export function DataEntrySection() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    uplinkFreq: "",
    downlinkFreq: "",
    signalStrength: "",
    dataRate: "",
    encryptionStatus: "",
  });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "saving" | "saved" | "error"
  >("idle");

  const { data: savedEntries } = useQuery<CommunicationsData[]>({
    queryKey: ["communications_data"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCommunicationsData();
    },
    enabled: !!actor && !isFetching,
  });

  const saveMut = useMutation({
    mutationFn: async (payload: CommunicationsData) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.saveCommunicationsData(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["communications_data"] });
      setForm({
        uplinkFreq: "",
        downlinkFreq: "",
        signalStrength: "",
        dataRate: "",
        encryptionStatus: "",
      });
      setSubmitStatus("saved");
      setTimeout(() => setSubmitStatus("idle"), 2500);
    },
    onError: () => setSubmitStatus("error"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("saving");
    saveMut.mutate({
      id: Date.now().toString(),
      timestamp: BigInt(Date.now() * 1_000_000),
      uplinkFreq: Number.parseFloat(form.uplinkFreq) || 0,
      downlinkFreq: Number.parseFloat(form.downlinkFreq) || 0,
      signalStrength: Number.parseFloat(form.signalStrength) || 0,
      dataRate: Number.parseFloat(form.dataRate) || 0,
      encryptionStatus: form.encryptionStatus,
    });
  };

  const last5 = (savedEntries ?? []).slice(-5).reverse();

  const FIELDS = [
    {
      key: "uplinkFreq" as const,
      label: "Uplink Freq (MHz)",
      placeholder: "e.g. 437.5",
    },
    {
      key: "downlinkFreq" as const,
      label: "Downlink Freq (MHz)",
      placeholder: "e.g. 437.0",
    },
    {
      key: "signalStrength" as const,
      label: "Signal Strength (dBm)",
      placeholder: "e.g. -85",
    },
    {
      key: "dataRate" as const,
      label: "Data Rate (Mbps)",
      placeholder: "e.g. 2.5",
    },
    {
      key: "encryptionStatus" as const,
      label: "Encryption Status",
      placeholder: "e.g. AES-256",
    },
  ];

  return (
    <div
      className="rounded-sm border border-gray-700 bg-gray-900 p-5 space-y-5"
      data-ocid="communications.data_entry.panel"
    >
      <div className="flex items-center gap-2">
        <Database className="w-4 h-4 text-green-400" />
        <p className="text-xs font-mono text-green-400 tracking-widest uppercase">
          Data Entry
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {FIELDS.map((field) => (
          <div key={field.key} className="space-y-1">
            <label
              htmlFor={`comm-entry-${field.key}`}
              className="text-xs font-mono text-green-400 tracking-widest"
            >
              {field.label}
            </label>
            <input
              id={`comm-entry-${field.key}`}
              type="text"
              value={form[field.key]}
              onChange={(e) =>
                setForm((f) => ({ ...f, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className="w-full bg-gray-800 border border-gray-700 rounded-sm px-3 py-1.5 text-xs font-mono text-foreground placeholder-gray-600 focus:outline-none focus:border-green-400"
              data-ocid={`communications.data_entry.${field.key}_input`}
            />
          </div>
        ))}

        <div className="flex items-end">
          <button
            type="submit"
            disabled={saveMut.isPending}
            className="w-full py-1.5 rounded-sm bg-green-600 text-black text-xs font-mono font-bold tracking-widest hover:bg-green-500 transition-smooth disabled:opacity-50"
            data-ocid="communications.data_entry.submit_button"
          >
            {saveMut.isPending ? "SAVING…" : "SAVE ENTRY"}
          </button>
        </div>
      </form>

      {submitStatus === "saved" && (
        <p
          className="text-xs font-mono text-green-400"
          data-ocid="communications.data_entry.success_state"
        >
          ✔ Entry saved successfully.
        </p>
      )}
      {submitStatus === "error" && (
        <p
          className="text-xs font-mono text-red-400"
          data-ocid="communications.data_entry.error_state"
        >
          ✘ Failed to save. Check actor connection.
        </p>
      )}

      {last5.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono border-collapse">
            <thead>
              <tr className="text-green-400 border-b border-gray-700">
                {[
                  "Timestamp",
                  "Uplink (MHz)",
                  "Downlink (MHz)",
                  "Signal (dBm)",
                  "Data Rate (Mbps)",
                ].map((h) => (
                  <th key={h} className="text-left py-1 px-2 tracking-widest">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {last5.map((row, i) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-800 hover:bg-gray-800"
                  data-ocid={`communications.data_entry.item.${i + 1}`}
                >
                  <td className="py-1 px-2 text-gray-400">
                    {new Date(
                      Number(row.timestamp) / 1_000_000,
                    ).toLocaleString()}
                  </td>
                  <td className="py-1 px-2 text-foreground">
                    {row.uplinkFreq}
                  </td>
                  <td className="py-1 px-2 text-foreground">
                    {row.downlinkFreq}
                  </td>
                  <td className="py-1 px-2 text-foreground">
                    {row.signalStrength}
                  </td>
                  <td className="py-1 px-2 text-foreground">{row.dataRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ---------- Simulation Lab Section ----------
export function SimLabSection() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const [simForm, setSimForm] = useState({
    uplinkFreq: "",
    downlinkFreq: "",
    signalStrength: "",
    dataRate: "",
  });
  const [simResult, setSimResult] = useState<SimResult | null>(null);

  const runMut = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      const sig = Number.parseFloat(simForm.signalStrength) || 0;
      const dr = Number.parseFloat(simForm.dataRate) || 0;
      const status = sig > -90 && dr > 1 ? "NOMINAL" : "WARNING";
      const linkBudget = sig + 120;
      const effectiveThroughput = dr * (Math.max(sig + 120, 0) / 120);
      const payload: SimResult = {
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1_000_000),
        department: "communications",
        status,
        notes: `Uplink: ${simForm.uplinkFreq} MHz | Downlink: ${simForm.downlinkFreq} MHz`,
        metric1Name: "Link Budget",
        metric1Value: linkBudget,
        metric2Name: "Effective Throughput",
        metric2Value: Number.parseFloat(effectiveThroughput.toFixed(3)),
        metric3Name: "Signal Strength",
        metric3Value: sig,
      };
      return actor.saveSimResult(payload);
    },
    onSuccess: (result) => {
      setSimResult(result);
      queryClient.invalidateQueries({ queryKey: ["sim_results"] });
    },
  });

  const SIM_FIELDS = [
    {
      key: "uplinkFreq" as const,
      label: "Uplink Freq (MHz)",
      placeholder: "e.g. 437.5",
    },
    {
      key: "downlinkFreq" as const,
      label: "Downlink Freq (MHz)",
      placeholder: "e.g. 437.0",
    },
    {
      key: "signalStrength" as const,
      label: "Signal Strength (dBm)",
      placeholder: "e.g. -85",
    },
    {
      key: "dataRate" as const,
      label: "Data Rate (Mbps)",
      placeholder: "e.g. 2.5",
    },
  ];

  return (
    <div
      className="rounded-sm border border-gray-700 bg-gray-900 p-5 space-y-5"
      data-ocid="communications.sim_lab.panel"
    >
      <div className="flex items-center gap-2">
        <FlaskConical className="w-4 h-4 text-green-400" />
        <p className="text-xs font-mono text-green-400 tracking-widest uppercase">
          Simulation Lab
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SIM_FIELDS.map((field) => (
          <div key={field.key} className="space-y-1">
            <label
              htmlFor={`comm-sim-${field.key}`}
              className="text-xs font-mono text-green-400 tracking-widest"
            >
              {field.label}
            </label>
            <input
              id={`comm-sim-${field.key}`}
              type="text"
              value={simForm[field.key]}
              onChange={(e) =>
                setSimForm((f) => ({ ...f, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className="w-full bg-gray-800 border border-gray-700 rounded-sm px-3 py-1.5 text-xs font-mono text-foreground placeholder-gray-600 focus:outline-none focus:border-green-400"
              data-ocid={`communications.sim_lab.${field.key}_input`}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => runMut.mutate()}
        disabled={runMut.isPending || isFetching}
        className="px-6 py-2 rounded-sm bg-green-700 text-black text-xs font-mono font-bold tracking-widest hover:bg-green-500 transition-smooth disabled:opacity-50"
        data-ocid="communications.sim_lab.run_button"
      >
        {runMut.isPending ? "RUNNING…" : "RUN SIMULATION"}
      </button>

      {simResult && (
        <div
          className="rounded-sm border border-gray-700 bg-gray-800 p-4 space-y-3"
          data-ocid="communications.sim_lab.result_panel"
        >
          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-0.5 rounded-sm text-xs font-mono font-bold tracking-widest border ${
                simResult.status === "NOMINAL"
                  ? "border-green-500 text-green-400 bg-green-950"
                  : "border-amber-500 text-amber-400 bg-amber-950"
              }`}
              data-ocid="communications.sim_lab.status_badge"
            >
              {simResult.status}
            </span>
            <span className="text-xs font-mono text-gray-400">
              {simResult.notes}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                name: simResult.metric1Name,
                value: simResult.metric1Value,
                unit: "dB",
              },
              {
                name: simResult.metric2Name,
                value: simResult.metric2Value,
                unit: "Mbps",
              },
              {
                name: simResult.metric3Name,
                value: simResult.metric3Value,
                unit: "dBm",
              },
            ].map((m, idx) => (
              <div
                key={m.name}
                className="space-y-0.5"
                data-ocid={`communications.sim_lab.metric.${idx + 1}`}
              >
                <p className="text-xs font-mono text-green-400 tracking-widest">
                  {m.name}
                </p>
                <p className="text-sm font-mono font-bold text-foreground">
                  {m.value.toFixed(2)}{" "}
                  <span className="text-xs font-normal text-gray-400">
                    {m.unit}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {runMut.isError && (
        <p
          className="text-xs font-mono text-red-400"
          data-ocid="communications.sim_lab.error_state"
        >
          ✘ Simulation failed. Check actor connection.
        </p>
      )}
    </div>
  );
}
