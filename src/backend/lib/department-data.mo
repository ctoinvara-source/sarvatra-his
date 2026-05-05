import List "mo:core/List";
import Types "../types/department-data";
import Array "mo:core/Array";

module {
  // ── Navigation ────────────────────────────────────────────────────────────
  public func saveNavigationData(
    store : List.List<Types.NavigationData>,
    data  : Types.NavigationData,
  ) : Types.NavigationData {
    store.add(data);
    data;
  };

  public func getNavigationData(
    store : List.List<Types.NavigationData>,
  ) : [Types.NavigationData] {
    store.toArray();
  };

  // ── Power ─────────────────────────────────────────────────────────────────
  public func savePowerData(
    store : List.List<Types.PowerData>,
    data  : Types.PowerData,
  ) : Types.PowerData {
    store.add(data);
    data;
  };

  public func getPowerData(
    store : List.List<Types.PowerData>,
  ) : [Types.PowerData] {
    store.toArray();
  };

  // ── Robotics ──────────────────────────────────────────────────────────────
  public func saveRoboticsData(
    store : List.List<Types.RoboticsData>,
    data  : Types.RoboticsData,
  ) : Types.RoboticsData {
    store.add(data);
    data;
  };

  public func getRoboticsData(
    store : List.List<Types.RoboticsData>,
  ) : [Types.RoboticsData] {
    store.toArray();
  };

  // ── Communications ────────────────────────────────────────────────────────
  public func saveCommunicationsData(
    store : List.List<Types.CommunicationsData>,
    data  : Types.CommunicationsData,
  ) : Types.CommunicationsData {
    store.add(data);
    data;
  };

  public func getCommunicationsData(
    store : List.List<Types.CommunicationsData>,
  ) : [Types.CommunicationsData] {
    store.toArray();
  };

  // ── Systems ───────────────────────────────────────────────────────────────
  public func saveSystemsData(
    store : List.List<Types.SystemsData>,
    data  : Types.SystemsData,
  ) : Types.SystemsData {
    store.add(data);
    data;
  };

  public func getSystemsData(
    store : List.List<Types.SystemsData>,
  ) : [Types.SystemsData] {
    store.toArray();
  };

  // ── AI ────────────────────────────────────────────────────────────────────
  public func saveAIData(
    store : List.List<Types.AIData>,
    data  : Types.AIData,
  ) : Types.AIData {
    store.add(data);
    data;
  };

  public func getAIData(
    store : List.List<Types.AIData>,
  ) : [Types.AIData] {
    store.toArray();
  };

  // ── Mission ───────────────────────────────────────────────────────────────
  public func saveMissionData(
    store : List.List<Types.MissionData>,
    data  : Types.MissionData,
  ) : Types.MissionData {
    store.add(data);
    data;
  };

  public func getMissionData(
    store : List.List<Types.MissionData>,
  ) : [Types.MissionData] {
    store.toArray();
  };

  // ── Sim Results ───────────────────────────────────────────────────────────
  public func saveSimResult(
    store  : List.List<Types.SimResult>,
    result : Types.SimResult,
  ) : Types.SimResult {
    store.add(result);
    result;
  };

  public func getSimResults(
    store      : List.List<Types.SimResult>,
    department : ?Text,
  ) : [Types.SimResult] {
    switch (department) {
      case null { store.toArray() };
      case (?d) { store.toArray().filter(func(r) { r.department == d }) };
    };
  };

  // ── SITARA Sim Runs ───────────────────────────────────────────────────────
  public func saveSitaraSimRun(
    store  : List.List<Types.SitaraSimRun>,
    simRun : Types.SitaraSimRun,
  ) : Types.SitaraSimRun {
    store.add(simRun);
    simRun;
  };

  public func getSitaraSimRuns(
    store : List.List<Types.SitaraSimRun>,
  ) : [Types.SitaraSimRun] {
    store.toArray();
  };

  // ── Scenario Profiles (seeded on boot) ───────────────────────────────────
  public func seedScenarioProfiles(store : List.List<Types.ScenarioProfile>) {
    if (store.size() > 0) return;

    // PSLV-C25 — Mars Orbiter Mission (MOM)
    store.add({
      id              = 1;
      vehicleType     = "PSLV";
      missionName     = "PSLV-C25 / Mars Orbiter Mission (Mangalyaan)";
      missionDate     = "2013-11-05";
      description     = "India's first interplanetary mission. PSLV-C25 placed the Mars Orbiter spacecraft into an Earth parking orbit before Trans-Mars Injection.";
      objectives      = "Develop interplanetary mission technologies; place MOM in Mars orbit; study Martian surface, atmosphere, and mineralogy.";
      trajectoryData  = "[{\"t\":0,\"alt\":0.0,\"vel\":0.0,\"pitch\":90.0,\"yaw\":0.0,\"roll\":0.0},{\"t\":20,\"alt\":2.1,\"vel\":185.0,\"pitch\":88.2,\"yaw\":0.1,\"roll\":0.0},{\"t\":60,\"alt\":18.5,\"vel\":620.0,\"pitch\":78.0,\"yaw\":0.3,\"roll\":0.0},{\"t\":90,\"alt\":42.0,\"vel\":980.0,\"pitch\":65.0,\"yaw\":0.5,\"roll\":0.0},{\"t\":114,\"alt\":74.0,\"vel\":1420.0,\"pitch\":52.0,\"yaw\":0.8,\"roll\":0.0},{\"t\":160,\"alt\":118.0,\"vel\":2100.0,\"pitch\":38.0,\"yaw\":1.0,\"roll\":0.0},{\"t\":260,\"alt\":168.0,\"vel\":3200.0,\"pitch\":22.0,\"yaw\":1.2,\"roll\":0.0},{\"t\":300,\"alt\":175.0,\"vel\":3450.0,\"pitch\":16.0,\"yaw\":1.3,\"roll\":0.0},{\"t\":460,\"alt\":200.0,\"vel\":4800.0,\"pitch\":8.0,\"yaw\":1.5,\"roll\":0.0},{\"t\":560,\"alt\":210.0,\"vel\":5500.0,\"pitch\":4.0,\"yaw\":1.6,\"roll\":0.0},{\"t\":660,\"alt\":230.0,\"vel\":6200.0,\"pitch\":2.0,\"yaw\":1.7,\"roll\":0.0},{\"t\":760,\"alt\":250.0,\"vel\":6800.0,\"pitch\":1.5,\"yaw\":1.8,\"roll\":0.0},{\"t\":860,\"alt\":300.0,\"vel\":7200.0,\"pitch\":1.0,\"yaw\":1.9,\"roll\":0.0},{\"t\":920,\"alt\":380.0,\"vel\":7500.0,\"pitch\":0.8,\"yaw\":2.0,\"roll\":0.0},{\"t\":990,\"alt\":450.0,\"vel\":7650.0,\"pitch\":0.5,\"yaw\":2.0,\"roll\":0.0},{\"t\":1080,\"alt\":600.0,\"vel\":7800.0,\"pitch\":0.3,\"yaw\":2.1,\"roll\":0.0},{\"t\":1200,\"alt\":860.0,\"vel\":7900.0,\"pitch\":0.2,\"yaw\":2.1,\"roll\":0.0},{\"t\":1440,\"alt\":2200.0,\"vel\":8100.0,\"pitch\":0.1,\"yaw\":2.2,\"roll\":0.0},{\"t\":1680,\"alt\":8500.0,\"vel\":8400.0,\"pitch\":0.0,\"yaw\":2.2,\"roll\":0.0},{\"t\":2700,\"alt\":23550.0,\"vel\":9200.0,\"pitch\":0.0,\"yaw\":2.3,\"roll\":0.0}]";
      totalDuration   = 2700.0;
      apogeeAltitude  = 23550.0;
      perigeeAltitude = 250.0;
      launchSite      = "SDSC SHAR, Sriharikota";
    });

    // GSLV-F10 — EOS-03 Earth Observation Satellite
    store.add({
      id              = 2;
      vehicleType     = "GSLV";
      missionName     = "GSLV-F10 / EOS-03 (GISAT-1)";
      missionDate     = "2021-08-12";
      description     = "GSLV-F10 intended to place EOS-03 in Geosynchronous Transfer Orbit. Encountered cryogenic upper-stage anomaly. Target: 576 km SSO.";
      objectives      = "Near-real-time imaging of large-area regions; disaster monitoring; agriculture and forestry assessment from GEO orbit.";
      trajectoryData  = "[{\"t\":0,\"alt\":0.0,\"vel\":0.0,\"pitch\":90.0,\"yaw\":0.0,\"roll\":0.0},{\"t\":25,\"alt\":3.0,\"vel\":230.0,\"pitch\":87.0,\"yaw\":0.2,\"roll\":0.0},{\"t\":70,\"alt\":22.0,\"vel\":780.0,\"pitch\":74.0,\"yaw\":0.4,\"roll\":0.0},{\"t\":110,\"alt\":55.0,\"vel\":1350.0,\"pitch\":58.0,\"yaw\":0.7,\"roll\":0.0},{\"t\":150,\"alt\":95.0,\"vel\":2100.0,\"pitch\":42.0,\"yaw\":1.0,\"roll\":0.0},{\"t\":200,\"alt\":140.0,\"vel\":3000.0,\"pitch\":28.0,\"yaw\":1.3,\"roll\":0.0},{\"t\":260,\"alt\":175.0,\"vel\":3850.0,\"pitch\":16.0,\"yaw\":1.5,\"roll\":0.0},{\"t\":310,\"alt\":185.0,\"vel\":4400.0,\"pitch\":10.0,\"yaw\":1.6,\"roll\":0.0},{\"t\":400,\"alt\":195.0,\"vel\":5200.0,\"pitch\":6.0,\"yaw\":1.7,\"roll\":0.0},{\"t\":500,\"alt\":210.0,\"vel\":6000.0,\"pitch\":3.5,\"yaw\":1.8,\"roll\":0.0},{\"t\":600,\"alt\":230.0,\"vel\":6700.0,\"pitch\":2.0,\"yaw\":1.9,\"roll\":0.0},{\"t\":700,\"alt\":260.0,\"vel\":7200.0,\"pitch\":1.2,\"yaw\":2.0,\"roll\":0.0},{\"t\":800,\"alt\":310.0,\"vel\":7600.0,\"pitch\":0.8,\"yaw\":2.0,\"roll\":0.0},{\"t\":900,\"alt\":380.0,\"vel\":7900.0,\"pitch\":0.5,\"yaw\":2.1,\"roll\":0.0},{\"t\":1000,\"alt\":450.0,\"vel\":8100.0,\"pitch\":0.3,\"yaw\":2.1,\"roll\":0.0},{\"t\":1100,\"alt\":520.0,\"vel\":8300.0,\"pitch\":0.2,\"yaw\":2.2,\"roll\":0.0},{\"t\":1200,\"alt\":576.0,\"vel\":8450.0,\"pitch\":0.1,\"yaw\":2.2,\"roll\":0.0},{\"t\":1300,\"alt\":576.0,\"vel\":8450.0,\"pitch\":0.1,\"yaw\":2.2,\"roll\":0.0},{\"t\":1400,\"alt\":576.0,\"vel\":8450.0,\"pitch\":0.0,\"yaw\":2.3,\"roll\":0.0},{\"t\":1500,\"alt\":576.0,\"vel\":8450.0,\"pitch\":0.0,\"yaw\":2.3,\"roll\":0.0}]";
      totalDuration   = 1500.0;
      apogeeAltitude  = 576.0;
      perigeeAltitude = 185.0;
      launchSite      = "SDSC SHAR, Sriharikota";
    });

    // RLV-TD HEX-01 — Reusable Launch Vehicle Technology Demonstrator
    store.add({
      id              = 3;
      vehicleType     = "RLV-TD";
      missionName     = "RLV-TD HEX-01 (Hypersonic Flight Experiment)";
      missionDate     = "2016-05-23";
      description     = "India's first reusable launch vehicle technology demonstrator. Winged RLV-TD boosted to hypersonic speeds by HS9 solid rocket, reached 65 km, re-entered at Mach 5, glided to Bay of Bengal splashdown.";
      objectives      = "Validate hypersonic aero-thermodynamic performance; characterise aero-heating; test autonomous guidance during re-entry; validate GPS-aided navigation.";
      trajectoryData  = "[{\"t\":0,\"alt\":0.0,\"vel\":0.0,\"pitch\":80.0,\"yaw\":0.0,\"roll\":0.0},{\"t\":10,\"alt\":1.5,\"vel\":150.0,\"pitch\":78.0,\"yaw\":0.0,\"roll\":0.0},{\"t\":20,\"alt\":5.2,\"vel\":380.0,\"pitch\":74.0,\"yaw\":0.1,\"roll\":0.0},{\"t\":35,\"alt\":12.0,\"vel\":680.0,\"pitch\":65.0,\"yaw\":0.2,\"roll\":0.0},{\"t\":50,\"alt\":22.0,\"vel\":1050.0,\"pitch\":55.0,\"yaw\":0.3,\"roll\":0.0},{\"t\":65,\"alt\":33.0,\"vel\":1450.0,\"pitch\":45.0,\"yaw\":0.4,\"roll\":0.0},{\"t\":80,\"alt\":44.0,\"vel\":1750.0,\"pitch\":36.0,\"yaw\":0.5,\"roll\":0.0},{\"t\":91,\"alt\":56.0,\"vel\":1900.0,\"pitch\":28.0,\"yaw\":0.5,\"roll\":0.0},{\"t\":100,\"alt\":62.0,\"vel\":1920.0,\"pitch\":20.0,\"yaw\":0.4,\"roll\":0.0},{\"t\":110,\"alt\":65.0,\"vel\":1840.0,\"pitch\":10.0,\"yaw\":0.3,\"roll\":0.0},{\"t\":125,\"alt\":62.0,\"vel\":1780.0,\"pitch\":0.0,\"yaw\":0.2,\"roll\":0.0},{\"t\":145,\"alt\":55.0,\"vel\":1900.0,\"pitch\":-8.0,\"yaw\":0.1,\"roll\":0.0},{\"t\":175,\"alt\":42.0,\"vel\":2100.0,\"pitch\":-14.0,\"yaw\":0.0,\"roll\":0.5},{\"t\":210,\"alt\":30.0,\"vel\":2300.0,\"pitch\":-18.0,\"yaw\":-0.2,\"roll\":1.0},{\"t\":250,\"alt\":20.0,\"vel\":2400.0,\"pitch\":-20.0,\"yaw\":-0.4,\"roll\":1.2},{\"t\":310,\"alt\":12.0,\"vel\":1900.0,\"pitch\":-15.0,\"yaw\":-0.5,\"roll\":0.8},{\"t\":380,\"alt\":6.0,\"vel\":1200.0,\"pitch\":-10.0,\"yaw\":-0.3,\"roll\":0.5},{\"t\":440,\"alt\":2.5,\"vel\":600.0,\"pitch\":-6.0,\"yaw\":-0.1,\"roll\":0.2},{\"t\":480,\"alt\":0.5,\"vel\":200.0,\"pitch\":-3.0,\"yaw\":0.0,\"roll\":0.0},{\"t\":500,\"alt\":0.0,\"vel\":80.0,\"pitch\":0.0,\"yaw\":0.0,\"roll\":0.0}]";
      totalDuration   = 500.0;
      apogeeAltitude  = 65.0;
      perigeeAltitude = 0.0;
      launchSite      = "SDSC SHAR, Sriharikota";
    });
  };

  public func getScenarioProfiles(
    store : List.List<Types.ScenarioProfile>,
  ) : [Types.ScenarioProfile] {
    store.toArray();
  };
  // ── Rover State ───────────────────────────────────────────────────────────
  public func saveRoverState(
    store : List.List<Types.RoverState>,
    state : Types.RoverState,
  ) : Types.RoverState {
    store.add(state);
    state;
  };

  public func getRoverHistory(
    store : List.List<Types.RoverState>,
    n     : Nat,
  ) : [Types.RoverState] {
    let all = store.toArray();
    let len = all.size();
    if (len <= n) { all } else {
      all.sliceToArray(len - n, len);
    };
  };

  // ── Physics Simulation Runs ───────────────────────────────────────────────
  public func savePhysicsSimRun(
    store  : List.List<Types.PhysicsSimRun>,
    simRun : Types.PhysicsSimRun,
  ) : Types.PhysicsSimRun {
    store.add(simRun);
    simRun;
  };

  public func getPhysicsSimRuns(
    store : List.List<Types.PhysicsSimRun>,
    n     : Nat,
  ) : [Types.PhysicsSimRun] {
    let all = store.toArray();
    let len = all.size();
    if (len <= n) { all } else {
      all.sliceToArray(len - n, len);
    };
  };

  // ── AI Decisions ──────────────────────────────────────────────────────────
  public func saveAIDecision(
    store    : List.List<Types.AIDecision>,
    decision : Types.AIDecision,
  ) : Types.AIDecision {
    store.add(decision);
    decision;
  };

  public func getAIDecisions(
    store : List.List<Types.AIDecision>,
    n     : Nat,
  ) : [Types.AIDecision] {
    let all = store.toArray();
    let len = all.size();
    if (len <= n) { all } else {
      all.sliceToArray(len - n, len);
    };
  };

  public func getRecentAIDecisions(
    store : List.List<Types.AIDecision>,
    n     : Nat,
  ) : [Types.AIDecision] {
    // Return last N decisions whose status is "pending" or any recent decision
    let all = store.toArray();
    let len = all.size();
    if (len <= n) { all } else {
      all.sliceToArray(len - n, len);
    };
  };
};
