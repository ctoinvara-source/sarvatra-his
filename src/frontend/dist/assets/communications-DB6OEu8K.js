import { u as useActor, r as reactExports, d as useQuery, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";
function CommunicationsPage() {
  const { actor } = useActor(createActor);
  const [uplink, setUplink] = reactExports.useState("");
  const [downlink, setDownlink] = reactExports.useState("");
  const [signal, setSignal] = reactExports.useState("");
  const [dataRate, setDataRate] = reactExports.useState("");
  const [encryption, setEncryption] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [simSignal, setSimSignal] = reactExports.useState("");
  const [simDataRate, setSimDataRate] = reactExports.useState("");
  const [simResult, setSimResult] = reactExports.useState(null);
  const { data: entries = [], refetch } = useQuery({
    queryKey: ["communicationsData"],
    queryFn: async () => actor ? actor.getCommunicationsData() : [],
    enabled: !!actor
  });
  async function handleSave(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveCommunicationsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1e6),
        uplinkFreq: Number(uplink),
        downlinkFreq: Number(downlink),
        signalStrength: Number(signal),
        dataRate: Number(dataRate),
        encryptionStatus: encryption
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
      setTimeout(() => setSaveMsg(""), 4e3);
    }
  }
  function handleRunSim(e) {
    e.preventDefault();
    const s = Number(simSignal);
    const d = Number(simDataRate);
    const linkQuality = s > 70 ? "Good" : "Poor";
    const effectiveThroughput = Number((d * s / 100).toFixed(2));
    const status = s > 70 ? "Active" : "Degraded";
    setSimResult({ linkQuality, effectiveThroughput, status });
  }
  const sorted = [...entries].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).slice(0, 5);
  const dataFields = [
    { id: "uplink", label: "Uplink Freq (MHz)", value: uplink, set: setUplink },
    {
      id: "downlink",
      label: "Downlink Freq (MHz)",
      value: downlink,
      set: setDownlink
    },
    {
      id: "signal",
      label: "Signal Strength (%)",
      value: signal,
      set: setSignal
    },
    {
      id: "dataRate",
      label: "Data Rate (Mbps)",
      value: dataRate,
      set: setDataRate
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "p-6 max-w-4xl mx-auto space-y-8",
      "data-ocid": "communications.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b pb-4", style: { borderColor: `${CYAN}44` }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono mb-1", style: { color: CYAN }, children: "ISRO · DEPT" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-2xl font-display font-bold tracking-widest",
              style: { color: CYAN },
              children: "COMMUNICATIONS & DATA"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-1", children: "Student Prototype — Data Entry & Simulation Lab" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "communications.data_entry.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-sm font-mono font-bold tracking-widest uppercase mb-4",
              style: { color: CYAN },
              children: "1 · Data Entry"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSave,
              className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4",
              children: [
                dataFields.map(({ id, label, value, set }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: id,
                      className: "block text-xs font-mono mb-1",
                      style: { color: SAFFRON },
                      children: label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id,
                      type: "number",
                      step: "any",
                      value,
                      onChange: (e) => set(e.target.value),
                      className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                      "data-ocid": `communications.${id}.input`
                    }
                  )
                ] }, id)),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "encryption",
                      className: "block text-xs font-mono mb-1",
                      style: { color: SAFFRON },
                      children: "Encryption"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "encryption",
                      value: encryption,
                      onChange: (e) => setEncryption(e.target.value),
                      className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                      "data-ocid": "communications.encryption.select",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select..." }),
                        ["AES-256", "RSA-2048", "None"].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      disabled: saving,
                      className: "px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border disabled:opacity-40",
                      style: {
                        background: `${GREEN}22`,
                        borderColor: `${GREEN}88`,
                        color: GREEN
                      },
                      "data-ocid": "communications.data_entry.submit_button",
                      children: saving ? "SAVING..." : "SAVE"
                    }
                  ),
                  saveMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-mono",
                      style: {
                        color: saveMsg.startsWith("✓") ? "#22c55e" : "#ef4444"
                      },
                      children: saveMsg
                    }
                  )
                ] })
              ]
            }
          ),
          sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 overflow-x-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase", children: "Last 5 Entries" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "table",
              {
                className: "w-full text-xs font-mono border-collapse",
                "data-ocid": "communications.data_entry.table",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: `1px solid ${CYAN}33` }, children: [
                    "Time",
                    "Uplink (MHz)",
                    "Downlink (MHz)",
                    "Signal (%)",
                    "Data Rate (Mbps)",
                    "Encryption"
                  ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "th",
                    {
                      className: "text-left py-2 pr-4 font-semibold",
                      style: { color: CYAN },
                      children: h
                    },
                    h
                  )) }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "tr",
                    {
                      className: "border-b border-border/30",
                      "data-ocid": `communications.data_entry.item.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4 text-muted-foreground", children: new Date(
                          Number(e.timestamp) / 1e6
                        ).toLocaleTimeString() }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.uplinkFreq }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.downlinkFreq }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.signalStrength }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.dataRate }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.encryptionStatus })
                      ]
                    },
                    e.id
                  )) })
                ]
              }
            )
          ] }),
          entries.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs font-mono text-muted-foreground mt-3",
              "data-ocid": "communications.data_entry.empty_state",
              children: "No entries yet — submit your first reading above."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "communications.sim_lab.section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "text-sm font-mono font-bold tracking-widest uppercase mb-4",
              style: { color: CYAN },
              children: "2 · Simulation Lab"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleRunSim,
              className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "sim-signal",
                      className: "block text-xs font-mono mb-1",
                      style: { color: SAFFRON },
                      children: "Signal Strength (%)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "sim-signal",
                      type: "number",
                      step: "any",
                      min: "0",
                      max: "100",
                      value: simSignal,
                      onChange: (e) => setSimSignal(e.target.value),
                      required: true,
                      className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                      "data-ocid": "communications.sim_lab.signal.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "sim-datarate",
                      className: "block text-xs font-mono mb-1",
                      style: { color: SAFFRON },
                      children: "Data Rate (Mbps)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "sim-datarate",
                      type: "number",
                      step: "any",
                      value: simDataRate,
                      onChange: (e) => setSimDataRate(e.target.value),
                      required: true,
                      className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                      "data-ocid": "communications.sim_lab.datarate.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border",
                    style: {
                      background: `${CYAN}22`,
                      borderColor: `${CYAN}88`,
                      color: CYAN
                    },
                    "data-ocid": "communications.sim_lab.run_button",
                    children: "RUN SIMULATION"
                  }
                ) })
              ]
            }
          ),
          simResult && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded border p-4",
              style: { borderColor: `${CYAN}55`, background: `${CYAN}08` },
              "data-ocid": "communications.sim_lab.result.panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-mono font-bold tracking-widest uppercase mb-3",
                    style: { color: CYAN },
                    children: "Simulation Results"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "text-xs font-mono w-full max-w-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [
                  ["Link Quality", simResult.linkQuality],
                  [
                    "Effective Throughput",
                    `${simResult.effectiveThroughput} Mbps`
                  ],
                  ["Status", simResult.status]
                ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-6 text-muted-foreground w-48", children: k }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "td",
                    {
                      className: "py-2 font-bold",
                      style: {
                        color: simResult.status === "Active" ? "#22c55e" : SAFFRON
                      },
                      children: v
                    }
                  )
                ] }, k)) }) })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  CommunicationsPage as default
};
