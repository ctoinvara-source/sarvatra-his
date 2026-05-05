import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import OpTypes "../types/operations";
import CommonTypes "../types/common";

module {
  public type LogEntry = OpTypes.LogEntry;
  public type LogFilter = OpTypes.LogFilter;
  public type Command = OpTypes.Command;
  public type ModuleState = OpTypes.ModuleState;
  public type TelemetryPoint = OpTypes.TelemetryPoint;
  public type Alert = OpTypes.Alert;
  public type ActivityEntry = OpTypes.ActivityEntry;

  // ── Helpers ────────────────────────────────────────────────────────────────

  func deptToText(d : CommonTypes.Department) : Text {
    switch d {
      case (#MissionDirector)    { "MissionDirector" };
      case (#Navigation)         { "Navigation" };
      case (#SystemsEngineering) { "SystemsEngineering" };
      case (#PowerThermal)       { "PowerThermal" };
      case (#Robotics)           { "Robotics" };
      case (#Communications)     { "Communications" };
      case (#AISoftware)         { "AISoftware" };
    };
  };

  func logTypeEq(a : CommonTypes.LogType, b : CommonTypes.LogType) : Bool {
    switch (a, b) {
      case (#UserAction, #UserAction)   { true };
      case (#Command, #Command)         { true };
      case (#AIDecision, #AIDecision)   { true };
      case (#Error, #Error)             { true };
      case (#Alert, #Alert)             { true };
      case (#System, #System)           { true };
      case _                            { false };
    };
  };

  func deptEq(a : CommonTypes.Department, b : CommonTypes.Department) : Bool {
    deptToText(a) == deptToText(b);
  };

  func _optDeptEq(_a : ?CommonTypes.Department, _b : ?CommonTypes.Department) : Bool {
    switch (_a, _b) {
      case (null, null) { true };
      case (?da, ?db)   { deptEq(da, db) };
      case _            { false };
    };
  };

  // Deterministic pseudo-sine approximation using integer arithmetic
  // Returns a value in [0.0, 1.0]
  func pseudoSine(x : Int) : Float {
    // Approximate sin via a polynomial fitted to [0, 2π]
    // We map x mod 628 → angle in [0, 2π]  (× 100 fixed-point)
    let period : Int = 628;
    let phase = ((x % period) + period) % period;
    let t : Float = phase.toFloat() / 100.0; // 0..6.28
    // sin approximation: Bhaskara I formula:  sin(x) ≈ 16x(π-x)/(5π²-4x(π-x))
    let pi : Float = 3.14159265;
    // Normalise to 0..π for first half, then mirror
    let (t2, flip) = if (t <= pi) { (t, false) } else { (t - pi, true) };
    let num = 16.0 * t2 * (pi - t2);
    let den = 5.0 * pi * pi - 4.0 * t2 * (pi - t2);
    let s = if (den == 0.0) { 0.0 } else { num / den };
    let s2 = if (flip) { -s } else { s };
    (s2 + 1.0) / 2.0; // normalise to [0, 1]
  };

  // Simple hash for metric name → seed offset
  func metricSeed(metric : Text) : Int {
    var h : Int = 0;
    for (c in metric.toIter()) {
      h := (h * 31 + Int.fromNat(c.toNat32().toNat())) % 1000;
    };
    h;
  };

  func deptSeed(dept : CommonTypes.Department) : Int {
    switch dept {
      case (#MissionDirector)    { 0 };
      case (#Navigation)         { 100 };
      case (#SystemsEngineering) { 200 };
      case (#PowerThermal)       { 300 };
      case (#Robotics)           { 400 };
      case (#Communications)     { 500 };
      case (#AISoftware)         { 600 };
    };
  };

  // ── Logs ──────────────────────────────────────────────────────────────────

  public func addLog(
    logs : List.List<LogEntry>,
    nextId : Nat,
    userId : CommonTypes.UserId,
    department : ?CommonTypes.Department,
    logType : CommonTypes.LogType,
    message : Text,
    metadata : ?Text,
    now : Int,
  ) : Nat {
    let entry : LogEntry = {
      id = nextId;
      timestamp = now;
      userId = userId;
      department = department;
      logType = logType;
      message = message;
      metadata = metadata;
    };
    logs.add(entry);
    nextId;
  };

  public func getLogs(
    logs : List.List<LogEntry>,
    filter : LogFilter,
  ) : [LogEntry] {
    logs.values()
      .filter(func(e : LogEntry) : Bool {
          switch (filter.userId) {
            case (?uid) { if (e.userId != uid) { return false } };
            case null {};
          };
          switch (filter.department) {
            case (?dept) {
              switch (e.department) {
                case null { return false };
                case (?ed) { if (not deptEq(ed, dept)) { return false } };
              };
            };
            case null {};
          };
          switch (filter.logType) {
            case (?lt) { if (not logTypeEq(e.logType, lt)) { return false } };
            case null {};
          };
          switch (filter.fromTime) {
            case (?ft) { if (e.timestamp < ft) { return false } };
            case null {};
          };
          switch (filter.toTime) {
            case (?tt) { if (e.timestamp > tt) { return false } };
            case null {};
          };
          switch (filter.searchText) {
            case (?st) {
              let lower = st.toLower();
              if (not e.message.toLower().contains(#text lower)) { return false };
            };
            case null {};
          };
          true;
        })
      .toArray();
  };

  public func searchLogs(
    logs : List.List<LogEntry>,
    searchTerm : Text,
  ) : [LogEntry] {
    let lower = searchTerm.toLower();
    logs.values()
      .filter(func(e : LogEntry) : Bool {
          e.message.toLower().contains(#text lower);
        })
      .toArray();
  };

  // ── Commands ──────────────────────────────────────────────────────────────

  public func issueCommand(
    commands : List.List<Command>,
    nextId : Nat,
    issuedBy : CommonTypes.UserId,
    department : CommonTypes.Department,
    command : Text,
    parameters : ?Text,
    now : Int,
  ) : Nat {
    let entry : Command = {
      id = nextId;
      issuedBy = issuedBy;
      department = department;
      command = command;
      parameters = parameters;
      status = #Pending;
      issuedAt = now;
      resolvedAt = null;
      overriddenBy = null;
      overrideReason = null;
    };
    commands.add(entry);
    nextId;
  };

  public func getCommands(
    commands : List.List<Command>,
    department : ?CommonTypes.Department,
  ) : [Command] {
    switch department {
      case null { commands.toArray() };
      case (?dept) {
        commands.values()
          .filter(func(c : Command) : Bool { deptEq(c.department, dept) })
          .toArray();
      };
    };
  };

  public func overrideCommand(
    commands : List.List<Command>,
    commandId : Nat,
    adminId : CommonTypes.UserId,
    reason : Text,
    now : Int,
  ) : Bool {
    var found = false;
    commands.mapInPlace(
      func(c : Command) : Command {
        if (c.id == commandId and (c.status == #Pending or c.status == #Executing)) {
          found := true;
          {
            c with
            status = #Overridden;
            resolvedAt = ?now;
            overriddenBy = ?adminId;
            overrideReason = ?reason;
          };
        } else {
          c;
        };
      }
    );
    found;
  };

  // ── Modules ───────────────────────────────────────────────────────────────

  public func getModuleStates(
    modules : Map.Map<Text, ModuleState>
  ) : [ModuleState] {
    modules.values().toArray();
  };

  public func toggleModule(
    modules : Map.Map<Text, ModuleState>,
    department : CommonTypes.Department,
    moduleName : Text,
    enabled : Bool,
    updatedBy : CommonTypes.UserId,
    now : Int,
  ) {
    let key = deptToText(department) # ":" # moduleName;
    let state : ModuleState = {
      department = department;
      moduleName = moduleName;
      enabled = enabled;
      updatedAt = now;
      updatedBy = updatedBy;
    };
    modules.add(key, state);
  };

  /// Seed default module states for all 7 departments
  public func seedModuleStates(
    modules : Map.Map<Text, ModuleState>,
    now : Int,
  ) {
    let deptModules : [(CommonTypes.Department, [Text])] = [
      (#MissionDirector,    ["MissionControl",  "AlertSystem",   "OverrideConsole", "AuditLog"]),
      (#Navigation,         ["FlightDynamics",  "OrbitCalc",     "AttitudeControl", "NavSensors"]),
      (#SystemsEngineering, ["ThermalMonitor",  "PowerBus",      "Diagnostics",     "HVACControl"]),
      (#PowerThermal,       ["SolarArrayCtrl",  "BatteryMgmt",   "ThermalLoop",     "PowerDist"]),
      (#Robotics,           ["ArmController",   "VisionSystem",  "MotionPlanner",   "SafetyGuard"]),
      (#Communications,     ["UplinkReceiver",  "DownlinkXmit",  "EncryptionLayer", "NetworkMesh"]),
      (#AISoftware,         ["MLInference",     "DataPipeline",  "ModelUpdater",    "AIMonitor"]),
    ];
    for ((dept, mods) in deptModules.values()) {
      for (modName in mods.values()) {
        let key = deptToText(dept) # ":" # modName;
        if (not modules.containsKey(key)) {
          let state : ModuleState = {
            department = dept;
            moduleName = modName;
            enabled = true;
            updatedAt = now;
            updatedBy = "system";
          };
          modules.add(key, state);
        };
      };
    };
  };

  // ── Telemetry ─────────────────────────────────────────────────────────────

  public func getTelemetry(
    department : CommonTypes.Department,
    metric : Text,
    now : Int,
  ) : [TelemetryPoint] {
    let intervalNs : Int = 30_000_000_000; // 30s intervals
    let count = 60;
    let seed = deptSeed(department) + metricSeed(metric);

    // Determine scale/unit based on metric keyword
    let (baseVal, amplitude, unit) : (Float, Float, Text) =
      if (metric.toLower().contains(#text "temp")) {
        (20.0, 15.0, "°C");
      } else if (metric.toLower().contains(#text "power") or metric.toLower().contains(#text "voltage")) {
        (28.5, 3.0, "V");
      } else if (metric.toLower().contains(#text "current")) {
        (5.0, 2.0, "A");
      } else if (metric.toLower().contains(#text "pressure")) {
        (101.3, 5.0, "kPa");
      } else if (metric.toLower().contains(#text "speed") or metric.toLower().contains(#text "velocity")) {
        (7800.0, 200.0, "m/s");
      } else if (metric.toLower().contains(#text "cpu") or metric.toLower().contains(#text "load")) {
        (45.0, 30.0, "%");
      } else if (metric.toLower().contains(#text "signal") or metric.toLower().contains(#text "rssi")) {
        (-60.0, 20.0, "dBm");
      } else {
        (50.0, 25.0, "");
      };

    let points = List.empty<TelemetryPoint>();
    for (i in Nat.range(0, count)) {
      let t = now - Int.fromNat(count - i) * intervalNs;
      // phase varies per point: seed + i * some step
      let phase : Int = seed + Int.fromNat(i) * 10;
      let noise : Float = pseudoSine(seed + Int.fromNat(i) * 7 + 37) * 2.0 - 1.0; // [-1, 1]
      let wave : Float = pseudoSine(phase) * amplitude;
      let value : Float = baseVal + wave + noise;
      points.add({
        timestamp = t;
        metric = metric;
        value = value;
        unit = unit;
      });
    };
    points.toArray();
  };

  // ── Alerts ────────────────────────────────────────────────────────────────

  public func getAlerts(
    alerts : List.List<Alert>,
    department : ?CommonTypes.Department,
  ) : [Alert] {
    switch department {
      case null { alerts.toArray() };
      case (?dept) {
        alerts.values()
          .filter(func(a : Alert) : Bool { deptEq(a.department, dept) })
          .toArray();
      };
    };
  };

  public func acknowledgeAlert(
    alerts : List.List<Alert>,
    alertId : Nat,
    userId : CommonTypes.UserId,
    now : Int,
  ) : Bool {
    var found = false;
    alerts.mapInPlace(
      func(a : Alert) : Alert {
        if (a.id == alertId and not a.acknowledged) {
          found := true;
          {
            a with
            acknowledged = true;
            acknowledgedBy = ?userId;
            acknowledgedAt = ?now;
          };
        } else { a };
      }
    );
    found;
  };

  public func createAlert(
    alerts : List.List<Alert>,
    nextId : Nat,
    department : CommonTypes.Department,
    severity : CommonTypes.AlertSeverity,
    title : Text,
    message : Text,
    now : Int,
  ) : Nat {
    let entry : Alert = {
      id = nextId;
      department = department;
      severity = severity;
      title = title;
      message = message;
      createdAt = now;
      acknowledged = false;
      acknowledgedBy = null;
      acknowledgedAt = null;
    };
    alerts.add(entry);
    nextId;
  };

  /// Seed sample alerts
  public func seedAlerts(
    alerts : List.List<Alert>,
    nextIdRef : { var val : Nat },
    now : Int,
  ) {
    let samples : [(CommonTypes.Department, CommonTypes.AlertSeverity, Text, Text)] = [
      (#PowerThermal,       #Warning,  "Battery Charge Low",          "Main battery bank at 42% — recharge recommended"),
      (#Navigation,         #Info,     "Orbit Insertion Nominal",     "All trajectory parameters within expected bounds"),
      (#SystemsEngineering, #Critical, "Coolant Loop Pressure Drop",  "Primary coolant loop pressure below safe threshold"),
      (#Communications,     #Warning,  "Signal Degradation Detected", "Uplink SNR dropped 8 dB in last 5 minutes"),
      (#Robotics,           #Info,     "Arm Calibration Complete",    "Robotic arm end-effector recalibrated successfully"),
      (#AISoftware,         #Warning,  "Model Inference Latency High","Average inference time exceeded 500ms threshold"),
      (#MissionDirector,    #Info,     "All Systems Nominal",         "Mission status: green across all departments"),
    ];
    for ((dept, sev, title, msg) in samples.values()) {
      let entry : Alert = {
        id = nextIdRef.val;
        department = dept;
        severity = sev;
        title = title;
        message = msg;
        createdAt = now;
        acknowledged = false;
        acknowledgedBy = null;
        acknowledgedAt = null;
      };
      alerts.add(entry);
      nextIdRef.val += 1;
    };
  };

  // ── Activity Stream ───────────────────────────────────────────────────────

  public func recordActivity(
    activity : List.List<ActivityEntry>,
    nextId : Nat,
    userId : CommonTypes.UserId,
    department : ?CommonTypes.Department,
    action : Text,
    details : ?Text,
    now : Int,
  ) : Nat {
    let entry : ActivityEntry = {
      id = nextId;
      timestamp = now;
      userId = userId;
      department = department;
      action = action;
      details = details;
    };
    activity.add(entry);
    nextId;
  };

  public func getActivityStream(
    activity : List.List<ActivityEntry>,
    limit : Nat,
  ) : [ActivityEntry] {
    let all = activity.toArray();
    let size = all.size();
    if (size == 0) { return [] };
    let start = if (size > limit) { size - limit : Nat } else { 0 };
    // Return in reverse-chronological order (newest first)
    let slice = all.sliceToArray(Int.fromNat(start), Int.fromNat(size));
    slice.reverse();
  };
};
