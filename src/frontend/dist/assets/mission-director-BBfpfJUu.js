import { u as useActor, r as reactExports, j as jsxRuntimeExports, b as createActor } from "./index-C4gxevNM.js";
const FIELD_BASE = "w-full bg-[#0a0f1a] border border-[#1e3a5f] text-[#e0f0ff] rounded px-3 py-2 focus:outline-none focus:border-[#00D4FF] placeholder-[#3a5a7a]";
const LABEL_BASE = "block text-xs font-bold text-[#00D4FF] mb-1 tracking-widest uppercase";
const SECTION = "bg-[#060c18] border border-[#1e3a5f] rounded-lg p-6 mb-6";
const BTN = "px-6 py-2 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200";
const DEPARTMENTS = [
  "Navigation & Flight Dynamics",
  "Systems Engineering",
  "Power & Thermal",
  "Robotics & Control",
  "Communications & Data",
  "AI & Software",
  "Mission Director"
];
const RECENT_DECISIONS = [
  {
    time: "09:14 IST",
    msg: "Navigation data updated — altitude confirmed at 452 km"
  },
  { time: "09:02 IST", msg: "Power check complete — all systems nominal" },
  {
    time: "08:47 IST",
    msg: "SITARA simulation run completed for PSLV profile"
  },
  { time: "08:30 IST", msg: "Mission phase transitioned to Orbital Insertion" }
];
function MissionDirectorPage() {
  const { actor } = useActor(createActor);
  const [missionPhase] = reactExports.useState("Orbital Insertion");
  const [missionName] = reactExports.useState("SARVATRA-1");
  const [launchDate] = reactExports.useState("2025-07-15");
  const [crewCount] = reactExports.useState(8);
  const [phase, setPhase] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [saveMsg, setSaveMsg] = reactExports.useState("");
  async function handleUpdateStatus(e) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const data = {
        id: `mission-${Date.now()}`,
        missionPhase: phase,
        crewStatus: notes,
        objectives: notes,
        completionPercent: 65,
        missionDuration: BigInt(0),
        timestamp: BigInt(Date.now())
      };
      await actor.saveMissionData(data);
      setSaveMsg("Status updated successfully!");
      setPhase("");
      setNotes("");
    } catch {
      setSaveMsg("Error saving. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[#030810] text-[#e0f0ff] p-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold tracking-[0.2em] text-[#00D4FF] uppercase", children: "Mission Director Dashboard" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#4a7a9b] mt-1 tracking-wider", children: "ISRO Mission Control — Central Oversight" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: SECTION, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5", children: "🛰️ Mission Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "mission.phase.card",
            className: "bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1", children: "Mission Phase" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-[#00D4FF]", children: missionPhase })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "mission.name.card",
            className: "bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1", children: "Mission Name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-[#e0f0ff]", children: missionName })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "mission.launch_date.card",
            className: "bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1", children: "Launch Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-[#e0f0ff]", children: launchDate })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "mission.crew_count.card",
            className: "bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1", children: "Crew Count" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-[#e0f0ff]", children: crewCount })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpdateStatus, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "mission-phase", className: LABEL_BASE, children: "New Mission Phase" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "mission-phase",
                "data-ocid": "mission.phase.input",
                type: "text",
                placeholder: "e.g. Orbital Insertion",
                className: FIELD_BASE,
                value: phase,
                onChange: (e) => setPhase(e.target.value),
                required: true
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "mission-notes", className: LABEL_BASE, children: "Notes / Objectives" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "mission-notes",
                "data-ocid": "mission.notes.input",
                type: "text",
                placeholder: "e.g. All systems nominal",
                className: FIELD_BASE,
                value: notes,
                onChange: (e) => setNotes(e.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "data-ocid": "mission.update_status.button",
              type: "submit",
              disabled: saving,
              className: `${BTN} bg-[#00D4FF] text-[#030810] hover:bg-[#00b8e0] disabled:opacity-50`,
              children: saving ? "Saving..." : "Update Status"
            }
          ),
          saveMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `text-sm font-semibold ${saveMsg.includes("Error") ? "text-red-400" : "text-[#138808]"}`,
              children: saveMsg
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: SECTION, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5", children: "🏛️ Department Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "table",
        {
          className: "w-full text-sm border-collapse",
          "data-ocid": "mission.dept_status.table",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-[#1e3a5f]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider", children: "Department" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider", children: "Status" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: DEPARTMENTS.map((dept, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `mission.dept_status.item.${i + 1}`,
                className: "border-b border-[#0e1f33] hover:bg-[#0a0f1a] transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-[#a0c4e0]", children: dept }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2 px-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold px-2 py-1 rounded bg-[#138808]/20 text-[#138808] tracking-wider", children: "NOMINAL" }) })
                ]
              },
              dept
            )) })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: SECTION, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5", children: "📋 Recent Decisions" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", "data-ocid": "mission.decisions.list", children: RECENT_DECISIONS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          "data-ocid": `mission.decisions.item.${RECENT_DECISIONS.indexOf(d) + 1}`,
          className: "flex items-start gap-3 bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-mono text-[#4a7a9b] shrink-0 mt-0.5 w-16", children: d.time }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-[#a0c4e0]", children: d.msg })
          ]
        },
        d.time
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center text-[10px] text-[#1e3a5f] tracking-widest mt-4", children: "DEVELOPED BY INVARA GROUP OF INDUSTRIES" })
  ] });
}
export {
  MissionDirectorPage as default
};
