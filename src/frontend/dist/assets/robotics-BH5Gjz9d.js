import { u as useActor, r as reactExports, d as useQuery, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
const SAFFRON = "#FF9933";
const CYAN = "#00D4FF";
const GREEN = "#138808";
function RoboticsPage() {
  const { actor } = useActor(createActor);
  const [j1, setJ1] = reactExports.useState("");
  const [j2, setJ2] = reactExports.useState("");
  const [j3, setJ3] = reactExports.useState("");
  const [j4, setJ4] = reactExports.useState("");
  const [payload, setPayload] = reactExports.useState("");
  const [effX, setEffX] = reactExports.useState("");
  const [effY, setEffY] = reactExports.useState("");
  const [effZ, setEffZ] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  const [simJ1, setSimJ1] = reactExports.useState("");
  const [simJ2, setSimJ2] = reactExports.useState("");
  const [simJ3, setSimJ3] = reactExports.useState("");
  const [simJ4, setSimJ4] = reactExports.useState("");
  const [simResult, setSimResult] = reactExports.useState(null);
  const { data: entries = [], refetch } = useQuery({
    queryKey: ["roboticsData"],
    queryFn: async () => actor ? actor.getRoboticsData() : [],
    enabled: !!actor
  });
  async function handleSave(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveRoboticsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1e6),
        joint1: Number(j1),
        joint2: Number(j2),
        joint3: Number(j3),
        joint4: Number(j4),
        payload: Number(payload),
        endEffectorX: Number(effX),
        endEffectorY: Number(effY),
        endEffectorZ: Number(effZ)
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
      setTimeout(() => setSaveMsg(""), 4e3);
    }
  }
  function handleRunSim(e) {
    e.preventDefault();
    const angles = [Number(simJ1), Number(simJ2), Number(simJ3), Number(simJ4)];
    const avg = angles.reduce((a, b) => a + b, 0) / 4;
    const maxDev = Math.max(...angles.map((a) => Math.abs(a - avg)));
    const reachDistance = Number((avg / 90 * 2.4).toFixed(2));
    const stabilityIndex = Math.max(0, Math.round(100 - maxDev));
    const status = stabilityIndex >= 70 ? "Stable" : "Unstable";
    setSimResult({ reachDistance, stabilityIndex, status });
  }
  const sorted = [...entries].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).slice(0, 5);
  const dataFields = [
    { id: "j1", label: "Joint 1 Angle (°)", value: j1, set: setJ1 },
    { id: "j2", label: "Joint 2 Angle (°)", value: j2, set: setJ2 },
    { id: "j3", label: "Joint 3 Angle (°)", value: j3, set: setJ3 },
    { id: "j4", label: "Joint 4 Angle (°)", value: j4, set: setJ4 },
    { id: "payload", label: "Payload (kg)", value: payload, set: setPayload },
    { id: "effX", label: "End Effector X (m)", value: effX, set: setEffX },
    { id: "effY", label: "End Effector Y (m)", value: effY, set: setEffY },
    { id: "effZ", label: "End Effector Z (m)", value: effZ, set: setEffZ }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-4xl mx-auto space-y-8", "data-ocid": "robotics.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b pb-4", style: { borderColor: `${GREEN}44` }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono mb-1", style: { color: GREEN }, children: "ISRO · DEPT" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-2xl font-display font-bold tracking-widest",
          style: { color: GREEN },
          children: "ROBOTICS & CONTROL"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-mono text-muted-foreground mt-1", children: "Student Prototype — Data Entry & Simulation Lab" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "robotics.data_entry.section", children: [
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
          className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4",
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
                  "data-ocid": `robotics.${id}.input`
                }
              )
            ] }, id)),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-full flex items-center gap-3", children: [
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
                  "data-ocid": "robotics.data_entry.submit_button",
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
            "data-ocid": "robotics.data_entry.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { style: { borderBottom: `1px solid ${GREEN}33` }, children: [
                "Time",
                "J1",
                "J2",
                "J3",
                "J4",
                "Payload (kg)",
                "X",
                "Y",
                "Z"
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
                  "data-ocid": `robotics.data_entry.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4 text-muted-foreground", children: new Date(
                      Number(e.timestamp) / 1e6
                    ).toLocaleTimeString() }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.joint1 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.joint2 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.joint3 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.joint4 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.payload }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.endEffectorX }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.endEffectorY }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-1.5 pr-4", children: e.endEffectorZ })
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
          "data-ocid": "robotics.data_entry.empty_state",
          children: "No entries yet — submit your first reading above."
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "robotics.sim_lab.section", children: [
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
          className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4",
          children: [
            [
              { label: "Joint 1 (°)", val: simJ1, set: setSimJ1, id: "j1" },
              { label: "Joint 2 (°)", val: simJ2, set: setSimJ2, id: "j2" },
              { label: "Joint 3 (°)", val: simJ3, set: setSimJ3, id: "j3" },
              { label: "Joint 4 (°)", val: simJ4, set: setSimJ4, id: "j4" }
            ].map(({ label, val, set, id }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: `sim-rob-${id}`,
                  className: "block text-xs font-mono mb-1",
                  style: { color: SAFFRON },
                  children: label
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: `sim-rob-${id}`,
                  type: "number",
                  step: "any",
                  value: val,
                  onChange: (e) => set(e.target.value),
                  required: true,
                  className: "w-full bg-background border border-border text-foreground text-xs font-mono rounded px-2.5 py-1.5 focus:outline-none",
                  "data-ocid": `robotics.sim_lab.${id}.input`
                }
              )
            ] }, id)),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "col-span-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                className: "px-5 py-2 text-xs font-mono font-bold tracking-widest uppercase rounded border",
                style: {
                  background: `${CYAN}22`,
                  borderColor: `${CYAN}88`,
                  color: CYAN
                },
                "data-ocid": "robotics.sim_lab.run_button",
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
          "data-ocid": "robotics.sim_lab.result.panel",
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
              ["Reach Distance", `${simResult.reachDistance} m`],
              ["Stability Index", `${simResult.stabilityIndex} / 100`],
              ["Status", simResult.status]
            ].map(([k, v]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 pr-6 text-muted-foreground w-40", children: k }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: "py-2 font-bold",
                  style: {
                    color: simResult.status === "Stable" ? "#22c55e" : SAFFRON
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
  RoboticsPage as default
};
