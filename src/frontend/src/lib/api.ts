import { createActor } from "@/backend";
import type {
  AlertSeverity,
  CreateUserPayload,
  Department,
  LogFilter,
  LogType,
  UpdateUserPayload,
  UserId,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";

// Hook to get the actor instance - used by api functions
export function useBackendActor() {
  return useActor(createActor);
}

// Type-safe wrapper that provides actor methods
// Used internally by hooks
export type BackendActor = ReturnType<typeof createActor>;

// Direct api call wrappers - these are called within React Query hooks
// with the actor obtained from useActor

export async function apiLogin(
  actor: BackendActor,
  username: string,
  passwordHash: string,
) {
  return actor.login(username, passwordHash);
}

export async function apiLogout(actor: BackendActor, sessionId: string) {
  return actor.logout(sessionId);
}

export async function apiValidateSession(
  actor: BackendActor,
  sessionId: string,
) {
  return actor.validateSession(sessionId);
}

export async function apiGetUsers(actor: BackendActor, sessionId: string) {
  return actor.getUsers(sessionId);
}

export async function apiCreateUser(
  actor: BackendActor,
  sessionId: string,
  payload: CreateUserPayload,
) {
  return actor.createUser(sessionId, payload);
}

export async function apiUpdateUser(
  actor: BackendActor,
  sessionId: string,
  userId: UserId,
  payload: UpdateUserPayload,
) {
  return actor.updateUser(sessionId, userId, payload);
}

export async function apiDeleteUser(
  actor: BackendActor,
  sessionId: string,
  userId: UserId,
) {
  return actor.deleteUser(sessionId, userId);
}

export async function apiResetPassword(
  actor: BackendActor,
  sessionId: string,
  userId: UserId,
  newPasswordHash: string,
) {
  return actor.resetPassword(sessionId, userId, newPasswordHash);
}

export async function apiGetLogs(
  actor: BackendActor,
  sessionId: string,
  filter: LogFilter,
) {
  return actor.getLogs(sessionId, filter);
}

export async function apiSearchLogs(
  actor: BackendActor,
  sessionId: string,
  searchTerm: string,
) {
  return actor.searchLogs(sessionId, searchTerm);
}

export async function apiAddLog(
  actor: BackendActor,
  sessionId: string,
  department: Department | null,
  logType: LogType,
  message: string,
  metadata: string | null,
) {
  return actor.addLog(sessionId, department, logType, message, metadata);
}

export async function apiIssueCommand(
  actor: BackendActor,
  sessionId: string,
  department: Department,
  command: string,
  parameters: string | null,
) {
  return actor.issueCommand(sessionId, department, command, parameters);
}

export async function apiGetCommands(
  actor: BackendActor,
  sessionId: string,
  department: Department | null,
) {
  return actor.getCommands(sessionId, department);
}

export async function apiOverrideCommand(
  actor: BackendActor,
  sessionId: string,
  commandId: bigint,
  reason: string,
) {
  return actor.overrideCommand(sessionId, commandId, reason);
}

export async function apiGetModuleStates(
  actor: BackendActor,
  sessionId: string,
) {
  return actor.getModuleStates(sessionId);
}

export async function apiToggleModule(
  actor: BackendActor,
  sessionId: string,
  department: Department,
  moduleName: string,
  enabled: boolean,
) {
  return actor.toggleModule(sessionId, department, moduleName, enabled);
}

export async function apiGetTelemetry(
  actor: BackendActor,
  sessionId: string,
  department: Department,
  metric: string,
) {
  return actor.getTelemetry(sessionId, department, metric);
}

export async function apiGetAlerts(
  actor: BackendActor,
  sessionId: string,
  department: Department | null,
) {
  return actor.getAlerts(sessionId, department);
}

export async function apiAcknowledgeAlert(
  actor: BackendActor,
  sessionId: string,
  alertId: bigint,
) {
  return actor.acknowledgeAlert(sessionId, alertId);
}

export async function apiCreateAlert(
  actor: BackendActor,
  sessionId: string,
  department: Department,
  severity: AlertSeverity,
  title: string,
  message: string,
) {
  return actor.createAlert(sessionId, department, severity, title, message);
}

export async function apiGetActivityStream(
  actor: BackendActor,
  sessionId: string,
  limit: number,
) {
  return actor.getActivityStream(sessionId, BigInt(limit));
}

// ── Rover / Physics / AI Decision APIs ────────────────────────────────────

import type { AIDecision, PhysicsSimRun, RoverState } from "@/backend";

export async function apiSaveRoverState(
  actor: BackendActor,
  state: RoverState,
): Promise<RoverState> {
  return actor.saveRoverState(state);
}

export async function apiGetRoverHistory(
  actor: BackendActor,
  n: number,
): Promise<RoverState[]> {
  return actor.getRoverHistory(BigInt(n));
}

export async function apiSavePhysicsSimRun(
  actor: BackendActor,
  simRun: PhysicsSimRun,
): Promise<bigint> {
  return actor.savePhysicsSimRun(simRun);
}

export async function apiGetPhysicsSimRuns(
  actor: BackendActor,
  n: number,
): Promise<PhysicsSimRun[]> {
  return actor.getPhysicsSimRuns(BigInt(n));
}

export async function apiSaveAIDecision(
  actor: BackendActor,
  decision: AIDecision,
): Promise<bigint> {
  return actor.saveAIDecision(decision);
}

export async function apiGetAIDecisions(
  actor: BackendActor,
  n: number,
): Promise<AIDecision[]> {
  return actor.getAIDecisions(BigInt(n));
}

export async function apiGetRecentAIDecisions(
  actor: BackendActor,
  n: number,
): Promise<AIDecision[]> {
  return actor.getRecentAIDecisions(BigInt(n));
}
