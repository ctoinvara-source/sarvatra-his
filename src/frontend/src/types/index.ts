// Re-export backend types directly
export {
  AlertSeverity,
  CommandStatus,
  Department,
  LogType,
  UserRole,
} from "@/backend";

export type {
  ActivityEntry,
  AIDecision,
  Alert,
  Command,
  CreateUserPayload,
  LogEntry,
  LogFilter,
  ModuleState,
  PhysicsSimRun,
  RoverState,
  Session,
  SessionId,
  SitaraSimRun,
  Timestamp,
  UpdateUserPayload,
  UserId,
  UserInfo,
  TelemetryPoint,
  LoginResult,
} from "@/backend";

// UI-only types
export interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: import("@/backend").UserRole[];
  department?: import("@/backend").Department;
}

export interface TelemetryMetric {
  key: string;
  label: string;
  unit: string;
  department: import("@/backend").Department;
}

export type AlertSeverityLevel =
  | "operational"
  | "warning"
  | "critical"
  | "offline"
  | "info";

export interface SimulatedTelemetry {
  metric: string;
  value: number;
  unit: string;
  trend: "up" | "down" | "stable";
}

// Mission / trajectory UI types
export type VehicleType = "PSLV" | "GSLV" | "RLV-TD" | "ROVER";

export interface LaunchParams {
  vehicleType: VehicleType;
  altitude: number;
  velocity: number;
  azimuth: number;
  windSpeed: number;
  windAzimuth: number;
  mass: number;
  thrust: number;
  drag: number;
}

export interface TrajectoryPoint {
  time: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  pitch: number;
  yaw: number;
  roll: number;
  altitude: number;
  speed: number;
}

export interface RiskZone {
  startTime: number;
  endTime: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  reason: string;
}

export type AIDecisionType =
  | "trajectory"
  | "collision"
  | "optimization"
  | "status"
  | "alert";
export type DecisionStatus = "pending" | "approved" | "rejected" | "expired";
export type RiskLevel = "low" | "medium" | "high" | "critical";

export interface JarvisDecision {
  id: string;
  type: AIDecisionType;
  suggestion: string;
  riskLevel: RiskLevel;
  timestamp: number;
  status: DecisionStatus;
  metadata: Record<string, unknown>;
}
