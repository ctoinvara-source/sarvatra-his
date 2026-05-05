import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Activity,
  Bot,
  CheckCircle2,
  Navigation,
  Radio,
  Zap,
} from "lucide-react";

// ── Static mission data (student prototype) ──────────────────────────────────

const STATUS_CARDS = [
  {
    id: "mission",
    icon: CheckCircle2,
    title: "Mission Status",
    badge: "ACTIVE",
    badgeColor: "bg-[#FF9933]/20 text-[#FF9933] border-[#FF9933]/40",
    detail1Label: "Mission",
    detail1Value: "SARVATRA-1",
    detail2Label: "Phase",
    detail2Value: "Launch Preparation",
  },
  {
    id: "health",
    icon: Activity,
    title: "System Health",
    badge: "NOMINAL",
    badgeColor: "bg-[#138808]/20 text-[#138808] border-[#138808]/40",
    detail1Label: "Status",
    detail1Value: "All Systems OK",
    detail2Label: "Errors",
    detail2Value: "0 Active",
  },
  {
    id: "power",
    icon: Zap,
    title: "Power Level",
    badge: "87%",
    badgeColor: "bg-[#00D4FF]/20 text-[#00D4FF] border-[#00D4FF]/40",
    detail1Label: "Solar Input",
    detail1Value: "4.2 kW",
    detail2Label: "Battery",
    detail2Value: "87% Charged",
    showProgress: true,
    progressValue: 87,
  },
  {
    id: "comms",
    icon: Radio,
    title: "Communications",
    badge: "UPLINK ACTIVE",
    badgeColor: "bg-[#138808]/20 text-[#138808] border-[#138808]/40",
    detail1Label: "Signal",
    detail1Value: "94% Strength",
    detail2Label: "Frequency",
    detail2Value: "S-Band 2.4 GHz",
  },
  {
    id: "nav",
    icon: Navigation,
    title: "Navigation",
    badge: "ON TRACK",
    badgeColor: "bg-[#138808]/20 text-[#138808] border-[#138808]/40",
    detail1Label: "Altitude",
    detail1Value: "350 km",
    detail2Label: "Velocity",
    detail2Value: "7.8 km/s",
  },
  {
    id: "ai",
    icon: Bot,
    title: "AI Status",
    badge: "STANDBY",
    badgeColor: "bg-[#FF9933]/20 text-[#FF9933] border-[#FF9933]/40",
    detail1Label: "Last Decision",
    detail1Value: "None pending",
    detail2Label: "Mode",
    detail2Value: "Passive Monitor",
  },
] as const;

const RECENT_ACTIVITY = [
  "Navigation data updated",
  "Power systems checked",
  "Communications link established",
  "Simulation lab run completed",
  "System health nominal",
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function MasterDashboard() {
  return (
    <div className="p-6 space-y-8" data-ocid="master.page">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-widest text-foreground font-mono">
          MISSION OVERVIEW
        </h1>
        <p className="text-sm text-muted-foreground tracking-wider">
          SARVATRA Advanced Mission System
        </p>
      </div>

      {/* Status Cards Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        data-ocid="master.cards.section"
      >
        {STATUS_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.id}
              className="bg-card border-border"
              data-ocid={`master.card.${card.id}`}
            >
              <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <CardTitle className="text-xs font-mono tracking-widest text-muted-foreground">
                    {card.title}
                  </CardTitle>
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                    card.badgeColor
                  }`}
                >
                  {card.badge}
                </span>
              </CardHeader>
              <CardContent className="space-y-2">
                {"showProgress" in card && card.showProgress && (
                  <Progress value={card.progressValue} className="h-1.5 mb-3" />
                )}
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">
                    {card.detail1Label}
                  </span>
                  <span className="text-foreground font-medium">
                    {card.detail1Value}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">
                    {card.detail2Label}
                  </span>
                  <span className="text-foreground font-medium">
                    {card.detail2Value}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div data-ocid="master.activity.section">
        <h2 className="text-xs font-mono tracking-widest text-muted-foreground mb-4">
          RECENT ACTIVITY
        </h2>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <ol className="space-y-3" data-ocid="master.activity.list">
              {RECENT_ACTIVITY.map((entry, i) => (
                <li
                  key={entry}
                  className="flex items-center gap-3 text-sm"
                  data-ocid={`master.activity.item.${i + 1}`}
                >
                  <span className="text-xs font-mono text-muted-foreground w-4">
                    {i + 1}.
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#138808] shrink-0" />
                  <span className="text-foreground">{entry}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
