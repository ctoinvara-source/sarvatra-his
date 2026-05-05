import { u as useActor, r as reactExports, d as useQuery, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";
function AISoftwarePage() {
  const { actor } = useActor(createActor);
  const [modelName, setModelName] = reactExports.useState("");
  const [accuracy, setAccuracy] = reactExports.useState("");
  const [latency, setLatency] = reactExports.useState("");
  const [datasetSize, setDatasetSize] = reactExports.useState("");
  const [pipelineStatus, setPipelineStatus] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [simAccuracy, setSimAccuracy] = reactExports.useState("");
  const [simLatency, setSimLatency] = reactExports.useState("");
  const [simResult, setSimResult] = reactExports.useState(null);
  const { data: entries = [], refetch } = useQuery({
    queryKey: ["aiData"],
    queryFn: async () => actor ? actor.getAIData() : [],
    enabled: !!actor
  });
  async function handleSave(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveAIData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1e6),
        modelName,
        accuracy: Number(accuracy),
        inferenceLatency: Number(latency),
        datasetSize: BigInt(datasetSize || "0"),
        pipelineStatus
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
      setTimeout(() => setSaveMsg(""), 4e3);
    }
  }
  function handleRunSim(e) {
    e.preventDefault();
    const a = Number(simAccuracy);
    const l = Number(simLatency);
    const rawScore = a / 100 * (1e3 / Math.max(l, 1)) * 10;
    const performanceScore = Math.min(100, Number(rawScore.toFixed(1)));
    const grade = performanceScore > 80 ? "Excellent" : performanceScore >= 60 ? "Good" : "Needs Improvement";
    const recommendation = performanceScore > 80 ? "Model is performing well — ready for deployment." : performanceScore >= 60 ? "Consider fine-tuning for better latency." : "Retrain with more data or optimize architecture.";
    setSimResult({ performanceScore, grade, recommendation });
  }
  const sorted = [...entries].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-4xl mx-auto space-y-8", "data-ocid": "ai.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b pb-4", style: { borderColor: `${CYAN}44` }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono mb-1", style: { color: CYAN }, children: "ISRO · DEPT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-2xl font-display font-bold tracking-widest",
          style: { color: CYAN },
          children: "AI & SOFTWARE SYSTEMS"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-1", children: "Student Prototype — Data Entry & Simulation Lab" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "ai.data_entry.section", children: [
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
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sm:col-span-2 md:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "modelName",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Model Name"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "modelName",
                  type: "text",
                  value: modelName,
                  onChange: (e) => setModelName(e.target.value),
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "ai.modelName.input"
                }
              )
            ] }),
            [
              {
                id: "accuracy",
                label: "Accuracy (%)",
                value: accuracy,
                set: setAccuracy
              },
              {
                id: "latency",
                label: "Latency (ms)",
                value: latency,
                set: setLatency
              },
              {
                id: "datasetSize",
                label: "Dataset Size (records)",
                value: datasetSize,
                set: setDatasetSize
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
                  "data-ocid": `ai.${id}.input`
                }
              )
            ] }, id)),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "pipelineStatus",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Pipeline Status"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "pipelineStatus",
                  value: pipelineStatus,
                  onChange: (e) => setPipelineStatus(e.target.value),
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "ai.pipelineStatus.select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select..." }),
                    ["Active", "Training", "Idle"].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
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
                  "data-ocid": "ai.data_entry.submit_button",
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
            "data-ocid": "ai.data_entry.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: `1px solid ${CYAN}33` }, children: [
                "Time",
                "Model",
                "Accuracy (%)",
                "Latency (ms)",
                "Dataset Size",
                "Pipeline"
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
                  "data-ocid": `ai.data_entry.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4 text-muted-foreground", children: new Date(
                      Number(e.timestamp) / 1e6
                    ).toLocaleTimeString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.modelName }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.accuracy }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.inferenceLatency }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: String(e.datasetSize) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.pipelineStatus })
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
          "data-ocid": "ai.data_entry.empty_state",
          children: "No entries yet — submit your first reading above."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "ai.sim_lab.section", children: [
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
                  htmlFor: "sim-accuracy",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Accuracy (%)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-accuracy",
                  type: "number",
                  step: "any",
                  min: "0",
                  max: "100",
                  value: simAccuracy,
                  onChange: (e) => setSimAccuracy(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "ai.sim_lab.accuracy.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "sim-latency",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Latency (ms)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-latency",
                  type: "number",
                  step: "any",
                  value: simLatency,
                  onChange: (e) => setSimLatency(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "ai.sim_lab.latency.input"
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
                "data-ocid": "ai.sim_lab.run_button",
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
          "data-ocid": "ai.sim_lab.result.panel",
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
              ["Performance Score", `${simResult.performanceScore} / 100`],
              ["Grade", simResult.grade],
              ["Recommendation", simResult.recommendation]
            ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-6 text-muted-foreground align-top w-44", children: k }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: "py-2 font-bold",
                  style: {
                    color: simResult.grade === "Excellent" ? "#22c55e" : simResult.grade === "Good" ? CYAN : SAFFRON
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
  AISoftwarePage as default
};
