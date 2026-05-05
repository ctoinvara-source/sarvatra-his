// Jarvis AI Decision Engine — browser-native TypeScript
import type { RiskZone, TrajectoryPoint } from "./trajectory-engine";

export type AIDecisionType =
  | "trajectory"
  | "collision"
  | "optimization"
  | "status"
  | "alert";
export type RiskLevel = "low" | "medium" | "high" | "critical";
export type DecisionStatus = "pending" | "approved" | "rejected" | "expired";

export interface JarvisDecision {
  id: string;
  type: AIDecisionType;
  suggestion: string;
  riskLevel: RiskLevel;
  timestamp: number; // Date.now()
  status: DecisionStatus;
  metadata: Record<string, unknown>;
}

// Rover state snapshot — matches backend RoverState fields used in analysis
export interface RoverSnapshot {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  speed: number;
  heading: number;
  health: number;
  status: string;
}

const EXPIRY_MS = 5 * 60 * 1000; // 5 minutes

function uid(): string {
  return `j-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export class JarvisEngine {
  private _decisions: JarvisDecision[] = [];
  private maxDecisions = 50;

  get decisions(): JarvisDecision[] {
    return [...this._decisions];
  }

  addDecision(
    type: AIDecisionType,
    suggestion: string,
    riskLevel: RiskLevel,
    metadata: Record<string, unknown> = {},
  ): JarvisDecision {
    const decision: JarvisDecision = {
      id: uid(),
      type,
      suggestion,
      riskLevel,
      timestamp: Date.now(),
      status: "pending",
      metadata,
    };
    this._decisions.unshift(decision);
    if (this._decisions.length > this.maxDecisions) {
      this._decisions = this._decisions.slice(0, this.maxDecisions);
    }
    return decision;
  }

  approve(id: string): boolean {
    const d = this._decisions.find((d) => d.id === id);
    if (!d || d.status !== "pending") return false;
    d.status = "approved";
    return true;
  }

  reject(id: string): boolean {
    const d = this._decisions.find((d) => d.id === id);
    if (!d || d.status !== "pending") return false;
    d.status = "rejected";
    return true;
  }

  /** Returns non-expired, non-rejected decisions */
  getActive(): JarvisDecision[] {
    const now = Date.now();
    return this._decisions.filter((d) => {
      if (d.status === "rejected") return false;
      if (d.status === "pending" && now - d.timestamp > EXPIRY_MS) {
        d.status = "expired";
        return false;
      }
      return true;
    });
  }

  /** Analyze current situation and generate contextual decisions */
  analyzeSituation(
    rover: RoverSnapshot | null,
    trajectory: TrajectoryPoint[] | null,
    risks: RiskZone[],
  ): JarvisDecision[] {
    const generated: JarvisDecision[] = [];

    // Rover health analysis
    if (rover) {
      if (rover.health < 30) {
        generated.push(
          this.addDecision(
            "alert",
            `Rover health critical at ${rover.health.toFixed(0)}%. Recommend immediate return-to-base protocol.`,
            "critical",
            { health: rover.health },
          ),
        );
      } else if (rover.health < 60) {
        generated.push(
          this.addDecision(
            "status",
            `Rover health at ${rover.health.toFixed(0)}%. Initiate diagnostic cycle and reduce traverse speed by 30%.`,
            "medium",
            { health: rover.health },
          ),
        );
      }

      if (rover.speed > 2.5) {
        generated.push(
          this.addDecision(
            "alert",
            `Rover speed ${rover.speed.toFixed(2)} m/s exceeds safe threshold. Recommend deceleration to 1.5 m/s.`,
            "high",
            { speed: rover.speed },
          ),
        );
      }
    }

    // Trajectory risk analysis
    const critRisks = risks.filter((r) => r.riskLevel === "critical");
    const highRisks = risks.filter((r) => r.riskLevel === "high");

    if (critRisks.length > 0) {
      generated.push(
        this.addDecision(
          "collision",
          `${critRisks.length} CRITICAL risk zone(s) detected. Abort and recalculate trajectory with +5° pitch offset.`,
          "critical",
          { riskZones: critRisks },
        ),
      );
    }

    if (highRisks.length > 0) {
      generated.push(
        this.addDecision(
          "trajectory",
          `${highRisks.length} HIGH risk zone(s) in hypersonic regime. Activate TPS pre-cooling and reduce thrust by 8%.`,
          "high",
          { riskZones: highRisks },
        ),
      );
    }

    // Trajectory optimization opportunity
    if (trajectory && trajectory.length > 0) {
      const maxAlt = Math.max(...trajectory.map((p) => p.altitude));
      const maxSpeed = Math.max(...trajectory.map((p) => p.speed));
      if (maxAlt > 300 && risks.length === 0) {
        generated.push(
          this.addDecision(
            "optimization",
            `Trajectory nominal. Peak altitude ${maxAlt.toFixed(1)} km, max speed ${(maxSpeed / 1000).toFixed(2)} km/s. All parameters within bounds.`,
            "low",
            { maxAlt, maxSpeed },
          ),
        );
      }
    }

    return generated;
  }

  clear(): void {
    this._decisions = [];
  }
}

// Singleton instance for cross-page use
export const jarvisEngine = new JarvisEngine();
