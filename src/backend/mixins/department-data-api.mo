import List   "mo:core/List";
import Types  "../types/department-data";
import DeptLib "../lib/department-data";

mixin (
  navData          : List.List<Types.NavigationData>,
  powerData        : List.List<Types.PowerData>,
  robotData        : List.List<Types.RoboticsData>,
  commData         : List.List<Types.CommunicationsData>,
  sysData          : List.List<Types.SystemsData>,
  aiData           : List.List<Types.AIData>,
  missData         : List.List<Types.MissionData>,
  simData          : List.List<Types.SimResult>,
  sitaraSimRuns    : List.List<Types.SitaraSimRun>,
  scenarioProfiles : List.List<Types.ScenarioProfile>,
  roverHistory     : List.List<Types.RoverState>,
  physicsSimRuns   : List.List<Types.PhysicsSimRun>,
  aiDecisions      : List.List<Types.AIDecision>,
) {
  // ── Update: save department data ─────────────────────────────────────────
  public func saveNavigationData(data : Types.NavigationData) : async Types.NavigationData {
    DeptLib.saveNavigationData(navData, data);
  };

  public func savePowerData(data : Types.PowerData) : async Types.PowerData {
    DeptLib.savePowerData(powerData, data);
  };

  public func saveRoboticsData(data : Types.RoboticsData) : async Types.RoboticsData {
    DeptLib.saveRoboticsData(robotData, data);
  };

  public func saveCommunicationsData(data : Types.CommunicationsData) : async Types.CommunicationsData {
    DeptLib.saveCommunicationsData(commData, data);
  };

  public func saveSystemsData(data : Types.SystemsData) : async Types.SystemsData {
    DeptLib.saveSystemsData(sysData, data);
  };

  public func saveAIData(data : Types.AIData) : async Types.AIData {
    DeptLib.saveAIData(aiData, data);
  };

  public func saveMissionData(data : Types.MissionData) : async Types.MissionData {
    DeptLib.saveMissionData(missData, data);
  };

  public func saveSimResult(result : Types.SimResult) : async Types.SimResult {
    DeptLib.saveSimResult(simData, result);
  };

  public func saveSitaraSimRun(simRun : Types.SitaraSimRun) : async Nat {
    ignore DeptLib.saveSitaraSimRun(sitaraSimRuns, simRun);
    simRun.id;
  };

  // ── Query: retrieve department data ──────────────────────────────────────
  public query func getNavigationData() : async [Types.NavigationData] {
    DeptLib.getNavigationData(navData);
  };

  public query func getPowerData() : async [Types.PowerData] {
    DeptLib.getPowerData(powerData);
  };

  public query func getRoboticsData() : async [Types.RoboticsData] {
    DeptLib.getRoboticsData(robotData);
  };

  public query func getCommunicationsData() : async [Types.CommunicationsData] {
    DeptLib.getCommunicationsData(commData);
  };

  public query func getSystemsData() : async [Types.SystemsData] {
    DeptLib.getSystemsData(sysData);
  };

  public query func getAIData() : async [Types.AIData] {
    DeptLib.getAIData(aiData);
  };

  public query func getMissionData() : async [Types.MissionData] {
    DeptLib.getMissionData(missData);
  };

  public query func getSimResults(department : ?Text) : async [Types.SimResult] {
    DeptLib.getSimResults(simData, department);
  };

  public query func getSitaraSimRuns() : async [Types.SitaraSimRun] {
    DeptLib.getSitaraSimRuns(sitaraSimRuns);
  };

  public query func getScenarioProfiles() : async [Types.ScenarioProfile] {
    DeptLib.getScenarioProfiles(scenarioProfiles);
  };
  // ── Rover State APIs ────────────────────────────────────────────────
  public func saveRoverState(state : Types.RoverState) : async Types.RoverState {
    DeptLib.saveRoverState(roverHistory, state);
  };

  public query func getRoverHistory(n : Nat) : async [Types.RoverState] {
    DeptLib.getRoverHistory(roverHistory, n);
  };

  // ── Physics Simulation Run APIs ───────────────────────────────────────
  public func savePhysicsSimRun(simRun : Types.PhysicsSimRun) : async Nat {
    ignore DeptLib.savePhysicsSimRun(physicsSimRuns, simRun);
    simRun.id;
  };

  public query func getPhysicsSimRuns(n : Nat) : async [Types.PhysicsSimRun] {
    DeptLib.getPhysicsSimRuns(physicsSimRuns, n);
  };

  // ── AI Decision APIs ─────────────────────────────────────────────────
  public func saveAIDecision(decision : Types.AIDecision) : async Nat {
    ignore DeptLib.saveAIDecision(aiDecisions, decision);
    decision.id;
  };

  public query func getAIDecisions(n : Nat) : async [Types.AIDecision] {
    DeptLib.getAIDecisions(aiDecisions, n);
  };

  public query func getRecentAIDecisions(n : Nat) : async [Types.AIDecision] {
    DeptLib.getRecentAIDecisions(aiDecisions, n);
  };
};
