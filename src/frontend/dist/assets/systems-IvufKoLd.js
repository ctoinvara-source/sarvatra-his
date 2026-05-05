import { u as useActor, r as reactExports, d as useQuery, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";
function SystemsPage() {
  const { actor } = useActor(createActor);
  const [cpu, setCpu] = reactExports.useState("");
  const [mem, setMem] = reactExports.useState("");
  const [power, setPower] = reactExports.useState("");
  const [version, setVersion] = reactExports.useState("");
  const [checksum, setChecksum] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [simCpu, setSimCpu] = reactExports.useState("");
  const [simMem, setSimMem] = reactExports.useState("");
  const [simResult, setSimResult] = reactExports.useState(null);
  const { data: entries = [], refetch } = useQuery({
    queryKey: ["systemsData"],
    queryFn: async () => actor ? actor.getSystemsData() : [],
    enabled: !!actor
  });
  async function handleSave(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveSystemsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1e6),
        cpuLoad: Number(cpu),
        memoryUsage: Number(mem),
        powerBudget: Number(power),
        thermalLoad: 0,
        checksumValid: checksum.trim().length > 0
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
      setTimeout(() => setSaveMsg(""), 4e3);
    }
  }
  function handleRunSim(e) {
    e.preventDefault();
    const c = Number(simCpu);
    const m = Number(simMem);
    const load = (c + m) / 2;
    const status = load < 70 ? "Optimal" : load <= 90 ? "Degraded" : "Critical";
    const recommendation = load < 70 ? "System running efficiently — no action needed." : load <= 90 ? "Consider reducing non-essential processes." : "Immediate intervention required — offload tasks.";
    setSimResult({ load, status, recommendation });
  }
  const sorted = [...entries].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-4xl mx-auto space-y-8", "data-ocid": "systems.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b pb-4", style: { borderColor: `${GREEN}44` }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono mb-1", style: { color: GREEN }, children: "ISRO · DEPT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-2xl font-display font-bold tracking-widest",
          style: { color: GREEN },
          children: "SYSTEMS ENGINEERING"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-1", children: "Student Prototype — Data Entry & Simulation Lab" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "systems.data_entry.section", children: [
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
            [
              { id: "cpu", label: "CPU Usage (%)", value: cpu, set: setCpu },
              { id: "mem", label: "Memory Usage (%)", value: mem, set: setMem },
              {
                id: "power",
                label: "Power Budget (W)",
                value: power,
                set: setPower
              }
            ].map(({ id, label, value, set }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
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
                  "data-ocid": `systems.${id}.input`
                }
              )
            ] }, id)),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "version",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "System Version"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "version",
                  type: "text",
                  value: version,
                  onChange: (e) => setVersion(e.target.value),
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "systems.version.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "checksum",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Integration Checksum"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "checksum",
                  type: "text",
                  value: checksum,
                  onChange: (e) => setChecksum(e.target.value),
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "systems.checksum.input"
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
                  "data-ocid": "systems.data_entry.submit_button",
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
            "data-ocid": "systems.data_entry.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: `1px solid ${GREEN}33` }, children: [
                "Time",
                "CPU (%)",
                "Memory (%)",
                "Power Budget (W)",
                "Checksum"
              ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "text-left py-2 pr-4 font-semibold",
                  style: { color: GREEN },
                  children: h
                },
                h
              )) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/30",
                  "data-ocid": `systems.data_entry.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4 text-muted-foreground", children: new Date(
                      Number(e.timestamp) / 1e6
                    ).toLocaleTimeString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.cpuLoad }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.memoryUsage }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.powerBudget }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.checksumValid ? "Valid" : "Invalid" })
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
          "data-ocid": "systems.data_entry.empty_state",
          children: "No entries yet — submit your first reading above."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "systems.sim_lab.section", children: [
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
                  htmlFor: "sim-cpu",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "CPU Usage (%)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-cpu",
                  type: "number",
                  step: "any",
                  min: "0",
                  max: "100",
                  value: simCpu,
                  onChange: (e) => setSimCpu(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "systems.sim_lab.cpu.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "sim-mem",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Memory Usage (%)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-mem",
                  type: "number",
                  step: "any",
                  min: "0",
                  max: "100",
                  value: simMem,
                  onChange: (e) => setSimMem(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "systems.sim_lab.mem.input"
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
                "data-ocid": "systems.sim_lab.run_button",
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
          "data-ocid": "systems.sim_lab.result.panel",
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
              ["System Load", `${simResult.load.toFixed(1)}%`],
              ["Health Status", simResult.status],
              ["Recommendation", simResult.recommendation]
            ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-6 text-muted-foreground align-top w-40", children: k }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: "py-2 font-bold",
                  style: {
                    color: simResult.status === "Optimal" ? "#22c55e" : simResult.status === "Degraded" ? SAFFRON : "#ef4444"
                  },
                  children: v
                }
              )
            ] }, k)) }) })
          ]
        }
      )
    ] })
  ] });
}
export {
  SystemsPage as default
};
