import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";
import AuthTypes "../types/auth";
import OpTypes "../types/operations";
import CommonTypes "../types/common";
import AuthLib "../lib/auth";
import OpsLib "../lib/operations";

mixin (
  users : Map.Map<AuthTypes.UserId, AuthTypes.User>,
  sessions : Map.Map<AuthTypes.SessionId, AuthTypes.Session>,
  logs : List.List<OpTypes.LogEntry>,
  commands : List.List<OpTypes.Command>,
  moduleStates : Map.Map<Text, OpTypes.ModuleState>,
  alerts : List.List<OpTypes.Alert>,
  activity : List.List<OpTypes.ActivityEntry>,
  nextLogId : { var val : Nat },
  nextCommandId : { var val : Nat },
  nextAlertId : { var val : Nat },
  nextActivityId : { var val : Nat },
) {

  // ── Internal helper ───────────────────────────────────────────────────────

  func requireSession(sessionId : AuthTypes.SessionId) : AuthTypes.UserInfo {
    let now = Time.now();
    switch (AuthLib.validateSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?info) { info };
    };
  };

  func requireAdmin(sessionId : AuthTypes.SessionId) : AuthTypes.UserInfo {
    let info = requireSession(sessionId);
    if (info.role != #Admin) {
      Runtime.trap("Forbidden: admin role required");
    };
    info;
  };

  // ── Logs ──────────────────────────────────────────────────────────────────

  public shared func addLog(
    sessionId : AuthTypes.SessionId,
    department : ?CommonTypes.Department,
    logType : CommonTypes.LogType,
    message : Text,
    metadata : ?Text,
  ) : async Nat {
    let info = requireSession(sessionId);
    let now = Time.now();
    let id = OpsLib.addLog(logs, nextLogId.val, info.id, department, logType, message, metadata, now);
    nextLogId.val += 1;
    // also record activity
    ignore OpsLib.recordActivity(activity, nextActivityId.val, info.id, department, "addLog", ?message, now);
    nextActivityId.val += 1;
    id;
  };

  public shared query func getLogs(
    sessionId : AuthTypes.SessionId,
    filter : OpTypes.LogFilter,
  ) : async [OpTypes.LogEntry] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_) { OpsLib.getLogs(logs, filter) };
    };
  };

  public shared query func searchLogs(
    sessionId : AuthTypes.SessionId,
    searchTerm : Text,
  ) : async [OpTypes.LogEntry] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_) { OpsLib.searchLogs(logs, searchTerm) };
    };
  };

  // ── Commands ──────────────────────────────────────────────────────────────

  public shared func issueCommand(
    sessionId : AuthTypes.SessionId,
    department : CommonTypes.Department,
    command : Text,
    parameters : ?Text,
  ) : async Nat {
    let info = requireSession(sessionId);
    let now = Time.now();
    let id = OpsLib.issueCommand(commands, nextCommandId.val, info.id, department, command, parameters, now);
    nextCommandId.val += 1;
    ignore OpsLib.recordActivity(activity, nextActivityId.val, info.id, ?department, "issueCommand", ?command, now);
    nextActivityId.val += 1;
    id;
  };

  public shared query func getCommands(
    sessionId : AuthTypes.SessionId,
    department : ?CommonTypes.Department,
  ) : async [OpTypes.Command] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_) { OpsLib.getCommands(commands, department) };
    };
  };

  /// Admin-only: override a command
  public shared func overrideCommand(
    sessionId : AuthTypes.SessionId,
    commandId : Nat,
    reason : Text,
  ) : async Bool {
    let info = requireAdmin(sessionId);
    let now = Time.now();
    let ok = OpsLib.overrideCommand(commands, commandId, info.id, reason, now);
    if (ok) {
      ignore OpsLib.recordActivity(activity, nextActivityId.val, info.id, null, "overrideCommand", ?reason, now);
      nextActivityId.val += 1;
    };
    ok;
  };

  // ── Modules ───────────────────────────────────────────────────────────────

  public shared query func getModuleStates(
    sessionId : AuthTypes.SessionId
  ) : async [OpTypes.ModuleState] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_) { OpsLib.getModuleStates(moduleStates) };
    };
  };

  /// Admin-only: toggle a named module
  public shared func toggleModule(
    sessionId : AuthTypes.SessionId,
    department : CommonTypes.Department,
    moduleName : Text,
    enabled : Bool,
  ) : async () {
    let info = requireAdmin(sessionId);
    let now = Time.now();
    OpsLib.toggleModule(moduleStates, department, moduleName, enabled, info.id, now);
    ignore OpsLib.recordActivity(activity, nextActivityId.val, info.id, ?department, "toggleModule", ?(moduleName # " -> " # (if enabled "on" else "off")), now);
    nextActivityId.val += 1;
  };

  // ── Telemetry ─────────────────────────────────────────────────────────────

  public shared query func getTelemetry(
    sessionId : AuthTypes.SessionId,
    department : CommonTypes.Department,
    metric : Text,
  ) : async [OpTypes.TelemetryPoint] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_) { OpsLib.getTelemetry(department, metric, now) };
    };
  };

  // ── Alerts ────────────────────────────────────────────────────────────────

  public shared query func getAlerts(
    sessionId : AuthTypes.SessionId,
    department : ?CommonTypes.Department,
  ) : async [OpTypes.Alert] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_) { OpsLib.getAlerts(alerts, department) };
    };
  };

  public shared func acknowledgeAlert(
    sessionId : AuthTypes.SessionId,
    alertId : Nat,
  ) : async Bool {
    let info = requireSession(sessionId);
    let now = Time.now();
    let ok = OpsLib.acknowledgeAlert(alerts, alertId, info.id, now);
    if (ok) {
      ignore OpsLib.recordActivity(activity, nextActivityId.val, info.id, null, "acknowledgeAlert", ?alertId.toText(), now);
      nextActivityId.val += 1;
    };
    ok;
  };

  /// Create a new alert — admin / engineer only
  public shared func createAlert(
    sessionId : AuthTypes.SessionId,
    department : CommonTypes.Department,
    severity : CommonTypes.AlertSeverity,
    title : Text,
    message : Text,
  ) : async Nat {
    let info = requireSession(sessionId);
    if (info.role == #Viewer) {
      Runtime.trap("Forbidden: insufficient role");
    };
    let now = Time.now();
    let id = OpsLib.createAlert(alerts, nextAlertId.val, department, severity, title, message, now);
    nextAlertId.val += 1;
    ignore OpsLib.recordActivity(activity, nextActivityId.val, info.id, ?department, "createAlert", ?title, now);
    nextActivityId.val += 1;
    id;
  };

  // ── Activity stream ───────────────────────────────────────────────────────

  /// Admin-only: return recent activity across all users
  public shared query func getActivityStream(
    sessionId : AuthTypes.SessionId,
    limit : Nat,
  ) : async [OpTypes.ActivityEntry] {
    let now = Time.now();
    switch (AuthLib.checkSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?info) {
        if (info.role != #Admin) {
          Runtime.trap("Forbidden: admin role required");
        };
        OpsLib.getActivityStream(activity, limit);
      };
    };
  };
};
