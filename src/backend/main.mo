import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import AuthTypes "types/auth";
import OpTypes "types/operations";
import AuthLib "lib/auth";
import OpsLib "lib/operations";
import AuthApi "mixins/auth-api";
import OpsApi "mixins/operations-api";
import DeptTypes "types/department-data";
import DeptDataApi "mixins/department-data-api";
import DeptDataLib "lib/department-data";

actor {
  // ── Persistent state ───────────────────────────────────────────────────────
  let users        = Map.empty<AuthTypes.UserId, AuthTypes.User>();
  let sessions     = Map.empty<AuthTypes.SessionId, AuthTypes.Session>();
  let logs         = List.empty<OpTypes.LogEntry>();
  let commands     = List.empty<OpTypes.Command>();
  let moduleStates = Map.empty<Text, OpTypes.ModuleState>();
  let alerts       = List.empty<OpTypes.Alert>();
  let activity     = List.empty<OpTypes.ActivityEntry>();

  // ── Department data stores ────────────────────────────────────────────────
  let navData   = List.empty<DeptTypes.NavigationData>();
  let powerData = List.empty<DeptTypes.PowerData>();
  let robotData = List.empty<DeptTypes.RoboticsData>();
  let commData  = List.empty<DeptTypes.CommunicationsData>();
  let sysData   = List.empty<DeptTypes.SystemsData>();
  let aiData    = List.empty<DeptTypes.AIData>();
  let missData  = List.empty<DeptTypes.MissionData>();
  let simData          = List.empty<DeptTypes.SimResult>();
  let sitaraSimRuns    = List.empty<DeptTypes.SitaraSimRun>();
  let scenarioProfiles = List.empty<DeptTypes.ScenarioProfile>();
  let roverHistory     = List.empty<DeptTypes.RoverState>();
  let physicsSimRuns   = List.empty<DeptTypes.PhysicsSimRun>();
  let aiDecisions      = List.empty<DeptTypes.AIDecision>();

  // ── ID counters ────────────────────────────────────────────────────────────
  let nextLogId      = { var val : Nat = 0 };
  let nextCommandId  = { var val : Nat = 0 };
  let nextAlertId    = { var val : Nat = 0 };
  let nextActivityId = { var val : Nat = 0 };

  // ── Seed demo data on first run ────────────────────────────────────────────
  do {
    let now = Time.now();
    AuthLib.seedDemoUsers(users, now);
    OpsLib.seedModuleStates(moduleStates, now);
    OpsLib.seedAlerts(alerts, nextAlertId, now);
    // Seed a few initial log entries
    ignore OpsLib.addLog(logs, nextLogId.val, "system", null, #System, "SARVATRA system initialised", null, now);
    nextLogId.val += 1;
    ignore OpsLib.addLog(logs, nextLogId.val, "admin",  null, #System, "Admin account seeded", null, now);
    nextLogId.val += 1;
    ignore OpsLib.recordActivity(activity, nextActivityId.val, "system", null, "system_init", ?"SARVATRA boot sequence complete", now);
    nextActivityId.val += 1;
    // Seed SITARA scenario profiles (idempotent — only seeds once)
    DeptDataLib.seedScenarioProfiles(scenarioProfiles);
  };

  // ── Mixin composition ─────────────────────────────────────────────────────
  include AuthApi(users, sessions);
  include OpsApi(users, sessions, logs, commands, moduleStates, alerts, activity,
                 nextLogId, nextCommandId, nextAlertId, nextActivityId);
  include DeptDataApi(navData, powerData, robotData, commData, sysData, aiData, missData, simData, sitaraSimRuns, scenarioProfiles, roverHistory, physicsSimRuns, aiDecisions);
};
