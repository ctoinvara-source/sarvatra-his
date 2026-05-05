import { createActor } from "@/backend";
import type { RoboticsData } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const inputCls =
  "w-full bg-gray-900 border border-gray-700 rounded px-2 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:border-orange-400";

const FIELD_LABELS: Record<string, string> = {
  payload: "Payload (kg)",
  endEffectorX: "EE X (mm)",
  endEffectorY: "EE Y (mm)",
  endEffectorZ: "EE Z (mm)",
};

type FormState = {
  joint1: string;
  joint2: string;
  joint3: string;
  joint4: string;
  payload: string;
  endEffectorX: string;
  endEffectorY: string;
  endEffectorZ: string;
};

const EMPTY_FORM: FormState = {
  joint1: "",
  joint2: "",
  joint3: "",
  joint4: "",
  payload: "",
  endEffectorX: "",
  endEffectorY: "",
  endEffectorZ: "",
};

export function RoboticsDataEntry() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  const { data: savedEntries = [] } = useQuery<RoboticsData[]>({
    queryKey: ["roboticsData"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRoboticsData();
    },
    enabled: !!actor,
  });

  const lastFive = [...savedEntries]
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    .slice(0, 5);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!actor) return;
    setSaving(true);
    setSaveMsg("");
    try {
      await actor.saveRoboticsData({
        id: Date.now().toString(),
        timestamp: BigInt(Date.now() * 1000000),
        joint1: Number(form.joint1),
        joint2: Number(form.joint2),
        joint3: Number(form.joint3),
        joint4: Number(form.joint4),
        payload: Number(form.payload),
        endEffectorX: Number(form.endEffectorX),
        endEffectorY: Number(form.endEffectorY),
        endEffectorZ: Number(form.endEffectorZ),
      });
      queryClient.invalidateQueries({ queryKey: ["roboticsData"] });
      setSaveMsg("\u2705 Saved");
      setForm(EMPTY_FORM);
    } catch {
      setSaveMsg("\u274c Save failed");
    } finally {
      setSaving(false);
    }
  }

  const jointKeys = ["joint1", "joint2", "joint3", "joint4"] as const;
  const extraKeys = [
    "payload",
    "endEffectorX",
    "endEffectorY",
    "endEffectorZ",
  ] as const;

  return (
    <div
      className="rounded border border-gray-700 bg-gray-800 p-4 space-y-4"
      data-ocid="robotics.data_entry.panel"
    >
      <p className="text-xs font-mono text-orange-400 tracking-widest uppercase">
        \uD83D\uDCCB Data Entry \u2014 Robotics
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {jointKeys.map((jk, i) => (
            <div key={jk} className="space-y-1">
              <label
                htmlFor={`de-${jk}`}
                className="text-xs font-mono text-orange-400"
              >
                Joint {i + 1} (\u00b0)
              </label>
              <input
                id={`de-${jk}`}
                type="number"
                placeholder="0"
                value={form[jk]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [jk]: e.target.value }))
                }
                className={inputCls}
                data-ocid={`robotics.de_${jk}.input`}
              />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {extraKeys.map((fk) => (
            <div key={fk} className="space-y-1">
              <label
                htmlFor={`de-${fk}`}
                className="text-xs font-mono text-orange-400"
              >
                {FIELD_LABELS[fk]}
              </label>
              <input
                id={`de-${fk}`}
                type="number"
                placeholder="0"
                value={form[fk]}
                onChange={(e) =>
                  setForm((p) => ({ ...p, [fk]: e.target.value }))
                }
                className={inputCls}
                data-ocid={`robotics.de_${fk}.input`}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-1.5 rounded bg-orange-500 text-black text-xs font-mono tracking-widest hover:bg-orange-400 transition-colors disabled:opacity-50"
            data-ocid="robotics.de_save.submit_button"
          >
            {saving ? "SAVING..." : "SAVE ENTRY"}
          </button>
          {saveMsg && (
            <span className="text-xs font-mono text-green-400">{saveMsg}</span>
          )}
        </div>
      </form>

      {lastFive.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-xs font-mono text-gray-400 mb-2 tracking-widest">
            LAST 5 ENTRIES
          </p>
          <table className="w-full text-xs font-mono">
            <thead>
              <tr className="border-b border-gray-700">
                {[
                  "Timestamp",
                  "J1 (\u00b0)",
                  "J2 (\u00b0)",
                  "J3 (\u00b0)",
                  "J4 (\u00b0)",
                  "Payload (kg)",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-orange-400 pb-1 pr-4 font-normal"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lastFive.map((row, idx) => (
                <tr
                  key={row.id}
                  className="border-b border-gray-800"
                  data-ocid={`robotics.de_entry.${idx + 1}`}
                >
                  <td className="py-1 pr-4 text-gray-400">
                    {new Date(
                      Number(row.timestamp) / 1000000,
                    ).toLocaleTimeString()}
                  </td>
                  <td className="py-1 pr-4">{row.joint1}</td>
                  <td className="py-1 pr-4">{row.joint2}</td>
                  <td className="py-1 pr-4">{row.joint3}</td>
                  <td className="py-1 pr-4">{row.joint4}</td>
                  <td className="py-1 pr-4">{row.payload}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
