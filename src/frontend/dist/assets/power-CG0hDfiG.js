import { u as useActor, r as reactExports, d as useQuery, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
function Field({
  id,
  label,
  value,
  onChange,
  type = "number",
  options
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "label",
      {
        htmlFor: id,
        className: "block text-xs font-mono mb-1",
        style: { color: SAFFRON },
        children: label
      }
    ),
    options ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        id,
        value,
        onChange: (e) => onChange(e.target.value),
        className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
        "data-ocid": `power.${id}.select`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select..." }),
          options.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: o, children: o }, o))
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id,
        type,
        step: "any",
        value,
        onChange: (e) => onChange(e.target.value),
        className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 placeholder:text-muted-foreground focus:outline-none",
        "data-ocid": `power.${id}.input`
      }
    )
  ] });
}
function PowerPage() {
  const { actor } = useActor(createActor);
  const [solar, setSolar] = reactExports.useState("");
  const [draw, setDraw] = reactExports.useState("");
  const [battery, setBattery] = reactExports.useState("");
  const [temp, setTemp] = reactExports.useState("");
  const [cooling, setCooling] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [simSolar, setSimSolar] = reactExports.useState("");
  const [simDraw, setSimDraw] = reactExports.useState("");
  const [simTemp, setSimTemp] = reactExports.useState("");
  const [simResult, setSimResult] = reactExports.useState(null);
  const { data: entries = [], refetch } = useQuery({
    queryKey: ["powerData"],
    queryFn: async () => actor ? actor.getPowerData() : [],
    enabled: !!actor
  });
  async function handleSave(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.savePowerData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1e6),
        solarInput: Number(solar),
        powerLoad: Number(draw),
        batteryCharge: Number(battery),
        temperature: Number(temp),
        coolingMode: cooling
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
      setTimeout(() => setSaveMsg(""), 4e3);
    }
  }
  function handleRunSim(e) {
    e.preventDefault();
    const s = Number(simSolar);
    const d = Number(simDraw);
    const t = Number(simTemp);
    const netBalance = s - d;
    const batteryStatus = netBalance > 0 ? "Charging" : "Discharging";
    const thermalStatus = t < 60 ? "Normal" : "Warning — Temp High";
    setSimResult({ netBalance, batteryStatus, thermalStatus });
  }
  const sorted = [...entries].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-4xl mx-auto space-y-8", "data-ocid": "power.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b pb-4", style: { borderColor: `${SAFFRON}44` }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono mb-1", style: { color: SAFFRON }, children: "ISRO · DEPT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-2xl font-display font-bold tracking-widest",
          style: { color: SAFFRON },
          children: "POWER & THERMAL MANAGEMENT"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-1", children: "Student Prototype — Data Entry & Simulation Lab" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "power.data_entry.section", children: [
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Field,
              {
                id: "solar",
                label: "Solar Input (W)",
                value: solar,
                onChange: setSolar
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Field,
              {
                id: "draw",
                label: "Power Draw (W)",
                value: draw,
                onChange: setDraw
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Field,
              {
                id: "battery",
                label: "Battery Charge (%)",
                value: battery,
                onChange: setBattery
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Field,
              {
                id: "temp",
                label: "Temperature (°C)",
                value: temp,
                onChange: setTemp
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Field,
              {
                id: "cooling",
                label: "Cooling Mode",
                value: cooling,
                onChange: setCooling,
                options: ["Active", "Passive", "Emergency"]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: saving,
                  className: "px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border disabled:opacity-40",
                  style: {
                    background: `${SAFFRON}22`,
                    borderColor: `${SAFFRON}88`,
                    color: SAFFRON
                  },
                  "data-ocid": "power.data_entry.submit_button",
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
            "data-ocid": "power.data_entry.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: `1px solid ${SAFFRON}33` }, children: [
                "Time",
                "Solar (W)",
                "Draw (W)",
                "Battery (%)",
                "Temp (°C)",
                "Cooling"
              ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "th",
                {
                  className: "text-left py-2 pr-4 font-semibold",
                  style: { color: SAFFRON },
                  children: h
                },
                h
              )) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((e, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "tr",
                {
                  className: "border-b border-border/30",
                  "data-ocid": `power.data_entry.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4 text-muted-foreground", children: new Date(
                      Number(e.timestamp) / 1e6
                    ).toLocaleTimeString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.solarInput }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.powerLoad }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.batteryCharge }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.temperature }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.coolingMode })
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
          "data-ocid": "power.data_entry.empty_state",
          children: "No entries yet — submit your first reading above."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "power.sim_lab.section", children: [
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
          className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "sim-solar",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Solar Input (W)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-solar",
                  type: "number",
                  step: "any",
                  value: simSolar,
                  onChange: (e) => setSimSolar(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "power.sim_lab.solar.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "sim-pdraw",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Power Draw (W)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-pdraw",
                  type: "number",
                  step: "any",
                  value: simDraw,
                  onChange: (e) => setSimDraw(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "power.sim_lab.draw.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "sim-ptemp",
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: "Temperature (°C)"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "sim-ptemp",
                  type: "number",
                  step: "any",
                  value: simTemp,
                  onChange: (e) => setSimTemp(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": "power.sim_lab.temp.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sm:col-span-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                className: "px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border",
                style: {
                  background: `${CYAN}22`,
                  borderColor: `${CYAN}88`,
                  color: CYAN
                },
                "data-ocid": "power.sim_lab.run_button",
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
          "data-ocid": "power.sim_lab.result.panel",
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
              [
                "Net Power Balance",
                `${simResult.netBalance > 0 ? "+" : ""}${simResult.netBalance.toFixed(1)} W`
              ],
              ["Battery Status", simResult.batteryStatus],
              ["Thermal Status", simResult.thermalStatus]
            ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-6 text-muted-foreground w-48", children: k }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: "py-2 font-bold",
                  style: {
                    color: v.includes("Warning") || v === "Discharging" ? SAFFRON : "#22c55e"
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
  PowerPage as default
};
