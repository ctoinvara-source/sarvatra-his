import { createActor } from "@/backend";
import type { MissionData } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useState } from "react";

const FIELD_BASE =
  "w-full bg-[#0a0f1a] border border-[#1e3a5f] text-[#e0f0ff] rounded px-3 py-2 focus:outline-none focus:border-[#00D4FF] placeholder-[#3a5a7a]";
const LABEL_BASE =
  "block text-xs font-bold text-[#00D4FF] mb-1 tracking-widest uppercase";
const SECTION = "bg-[#060c18] border border-[#1e3a5f] rounded-lg p-6 mb-6";
const BTN =
  "px-6 py-2 rounded font-bold text-sm tracking-widest uppercase transition-all duration-200";

const DEPARTMENTS = [
  "Navigation & Flight Dynamics",
  "Systems Engineering",
  "Power & Thermal",
  "Robotics & Control",
  "Communications & Data",
  "AI & Software",
  "Mission Director",
];

const RECENT_DECISIONS = [
  {
    time: "09:14 IST",
    msg: "Navigation data updated — altitude confirmed at 452 km",
  },
  { time: "09:02 IST", msg: "Power check complete — all systems nominal" },
  {
    time: "08:47 IST",
    msg: "SITARA simulation run completed for PSLV profile",
  },
  { time: "08:30 IST", msg: "Mission phase transitioned to Orbital Insertion" },
];

export default function MissionDirectorPage() {
  const { actor } = useActor(createActor);

  // Status card values (display)
  const [missionPhase] = useState("Orbital Insertion");
  const [missionName] = useState("SARVATRA-1");
  const [launchDate] = useState("2025-07-15");
  const [crewCount] = useState(8);

  // Update form state
  const [phase, setPhase] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  async function handleUpdateStatus(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      const data: MissionData = {
        id: `mission-${Date.now()}`,
        missionPhase: phase,
        crewStatus: notes,
        objectives: notes,
        completionPercent: 65,
        missionDuration: BigInt(0),
        timestamp: BigInt(Date.now()),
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

  return (
    <div className="min-h-screen bg-[#030810] text-[#e0f0ff] p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-[0.2em] text-[#00D4FF] uppercase">
          Mission Director Dashboard
        </h1>
        <p className="text-xs text-[#4a7a9b] mt-1 tracking-wider">
          ISRO Mission Control — Central Oversight
        </p>
      </div>

      {/* Section 1 — Mission Status Cards + Update Form */}
      <div className={SECTION}>
        <h2 className="text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5">
          🛰️ Mission Status
        </h2>

        {/* Status Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div
            data-ocid="mission.phase.card"
            className="bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3"
          >
            <div className="text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1">
              Mission Phase
            </div>
            <div className="text-sm font-semibold text-[#00D4FF]">
              {missionPhase}
            </div>
          </div>
          <div
            data-ocid="mission.name.card"
            className="bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3"
          >
            <div className="text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1">
              Mission Name
            </div>
            <div className="text-sm font-semibold text-[#e0f0ff]">
              {missionName}
            </div>
          </div>
          <div
            data-ocid="mission.launch_date.card"
            className="bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3"
          >
            <div className="text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1">
              Launch Date
            </div>
            <div className="text-sm font-semibold text-[#e0f0ff]">
              {launchDate}
            </div>
          </div>
          <div
            data-ocid="mission.crew_count.card"
            className="bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3"
          >
            <div className="text-[10px] font-bold text-[#4a7a9b] uppercase tracking-widest mb-1">
              Crew Count
            </div>
            <div className="text-sm font-semibold text-[#e0f0ff]">
              {crewCount}
            </div>
          </div>
        </div>

        {/* Update Form */}
        <form onSubmit={handleUpdateStatus}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="mission-phase" className={LABEL_BASE}>
                New Mission Phase
              </label>
              <input
                id="mission-phase"
                data-ocid="mission.phase.input"
                type="text"
                placeholder="e.g. Orbital Insertion"
                className={FIELD_BASE}
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
                required
              />
            </div>
            <div>
              <label htmlFor="mission-notes" className={LABEL_BASE}>
                Notes / Objectives
              </label>
              <input
                id="mission-notes"
                data-ocid="mission.notes.input"
                type="text"
                placeholder="e.g. All systems nominal"
                className={FIELD_BASE}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              data-ocid="mission.update_status.button"
              type="submit"
              disabled={saving}
              className={`${BTN} bg-[#00D4FF] text-[#030810] hover:bg-[#00b8e0] disabled:opacity-50`}
            >
              {saving ? "Saving..." : "Update Status"}
            </button>
            {saveMsg && (
              <span
                className={`text-sm font-semibold ${saveMsg.includes("Error") ? "text-red-400" : "text-[#138808]"}`}
              >
                {saveMsg}
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Section 2 — Department Status Table */}
      <div className={SECTION}>
        <h2 className="text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5">
          🏛️ Department Status
        </h2>
        <div className="overflow-x-auto">
          <table
            className="w-full text-sm border-collapse"
            data-ocid="mission.dept_status.table"
          >
            <thead>
              <tr className="border-b border-[#1e3a5f]">
                <th className="text-left py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider">
                  Department
                </th>
                <th className="text-center py-2 px-3 text-[#4a7a9b] font-semibold uppercase text-xs tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {DEPARTMENTS.map((dept, i) => (
                <tr
                  key={dept}
                  data-ocid={`mission.dept_status.item.${i + 1}`}
                  className="border-b border-[#0e1f33] hover:bg-[#0a0f1a] transition-colors"
                >
                  <td className="py-2 px-3 text-[#a0c4e0]">{dept}</td>
                  <td className="py-2 px-3 text-center">
                    <span className="text-xs font-bold px-2 py-1 rounded bg-[#138808]/20 text-[#138808] tracking-wider">
                      NOMINAL
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3 — Recent Decisions */}
      <div className={SECTION}>
        <h2 className="text-sm font-bold tracking-widest text-[#FF9933] uppercase mb-5">
          📋 Recent Decisions
        </h2>
        <ul className="space-y-3" data-ocid="mission.decisions.list">
          {RECENT_DECISIONS.map((d) => (
            <li
              key={d.time}
              data-ocid={`mission.decisions.item.${RECENT_DECISIONS.indexOf(d) + 1}`}
              className="flex items-start gap-3 bg-[#0a0f1a] border border-[#1e3a5f] rounded p-3"
            >
              <span className="text-[10px] font-mono text-[#4a7a9b] shrink-0 mt-0.5 w-16">
                {d.time}
              </span>
              <span className="text-sm text-[#a0c4e0]">{d.msg}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="text-center text-[10px] text-[#1e3a5f] tracking-widest mt-4">
        DEVELOPED BY INVARA GROUP OF INDUSTRIES
      </div>
    </div>
  );
}
