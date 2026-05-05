module {
  // Navigation & Flight Dynamics
  public type NavigationData = {
    id        : Text;
    timestamp : Int;
    altitude  : Float;
    velocity  : Float;
    heading   : Float;
    latitude  : Float;
    longitude : Float;
    fuelLevel : Float;
  };

  // Power & Thermal
  public type PowerData = {
    id           : Text;
    timestamp    : Int;
    powerLoad    : Float;
    solarInput   : Float;
    batteryCharge: Float;
    temperature  : Float;
    coolingMode  : Text;
  };

  // Robotics & Control
  public type RoboticsData = {
    id            : Text;
    timestamp     : Int;
    joint1        : Float;
    joint2        : Float;
    joint3        : Float;
    joint4        : Float;
    payload       : Float;
    endEffectorX  : Float;
    endEffectorY  : Float;
    endEffectorZ  : Float;
  };

  // Communications & Data
  public type CommunicationsData = {
    id               : Text;
    timestamp        : Int;
    uplinkFreq       : Float;
    downlinkFreq     : Float;
    signalStrength   : Float;
    dataRate         : Float;
    encryptionStatus : Text;
  };

  // Systems Engineering
  public type SystemsData = {
    id            : Text;
    timestamp     : Int;
    cpuLoad       : Float;
    memoryUsage   : Float;
    powerBudget   : Float;
    thermalLoad   : Float;
    checksumValid : Bool;
  };

  // AI & Software
  public type AIData = {
    id               : Text;
    timestamp        : Int;
    modelName        : Text;
    accuracy         : Float;
    inferenceLatency : Float;
    datasetSize      : Nat;
    pipelineStatus   : Text;
  };

  // Mission Director
  public type MissionData = {
    id                : Text;
    timestamp         : Int;
    missionPhase      : Text;
    objectives        : Text;
    completionPercent : Float;
    crewStatus        : Text;
    missionDuration   : Nat;
  };

  // SITARA Trajectory Simulation Run
  public type SitaraSimRun = {
    id               : Nat;
    timestamp        : Int;
    vehicleType      : Text;  // "PSLV" | "GSLV" | "RLV-TD"
    missionProfile   : Text;
    simulationType   : Text;  // "A" | "B" | "C"
    inputParams      : Text;  // JSON string
    trajectoryPoints : Text;  // JSON string array [{t,alt,vel,pitch,yaw,roll}]
    status           : Text;
    windBias         : Float;
    maxAltitude      : Float; // km
    maxVelocity      : Float; // m/s
    maxPitch         : Float; // deg
    maxYaw           : Float; // deg
    maxRoll          : Float; // deg
    dispersionStats  : Text;  // JSON string
  };

  // ISRO Mission Scenario Profile (pre-seeded)
  public type ScenarioProfile = {
    id               : Nat;
    vehicleType      : Text;
    missionName      : Text;
    missionDate      : Text;
    description      : Text;
    objectives       : Text;
    trajectoryData   : Text;  // JSON string array [{t,alt,vel,pitch,yaw,roll}]
    totalDuration    : Float; // seconds
    apogeeAltitude   : Float; // km
    perigeeAltitude  : Float; // km
    launchSite       : Text;
  };

  // Simulation Lab result (shared across departments)
  public type SimResult = {
    id           : Text;
    timestamp    : Int;
    department   : Text;
    status       : Text;
    metric1Name  : Text;
    metric1Value : Float;
    metric2Name  : Text;
    metric2Value : Float;
    metric3Name  : Text;
    metric3Value : Float;
    notes        : Text;
  };
  // ── Rover Physics State ──────────────────────────────────────────────────
  public type RoverState = {
    id        : Text;
    timestamp : Int;
    x         : Float;
    y         : Float;
    z         : Float;
    vx        : Float;
    vy        : Float;
    vz        : Float;
    heading   : Float;
    speed     : Float;
    mass      : Float;
    friction  : Float;
    drag      : Float;
    health    : Float;
    status    : Text; // "idle" | "moving" | "stopped" | "error"
  };

  // ── Physics Simulation Run ────────────────────────────────────────────────
  public type PhysicsSimRun = {
    id                : Nat;
    timestamp         : Int;
    vehicleType       : Text; // "ROVER" | "PSLV" | "GSLV"
    duration          : Float;
    timeStep          : Float;
    trajectoryPoints  : Text; // JSON [{x,y,z,vx,vy,vz,time}]
    collisionDetected : Bool;
    riskZones         : Text; // JSON [{x,y,z,radius,level}]
  };

  // ── AI Decision Log ───────────────────────────────────────────────────────
  public type AIDecision = {
    id           : Nat;
    timestamp    : Int;
    decisionType : Text; // "trajectory" | "collision" | "optimization"
    suggestion   : Text;
    riskLevel    : Text; // "low" | "medium" | "high" | "critical"
    status       : Text; // "pending" | "approved" | "rejected"
    metadata     : Text; // JSON extra context
  };

  // ── Mission Control Snapshot ──────────────────────────────────────────────
  public type MissionControl = {
    id            : Text;
    timestamp     : Int;
    missionPhase  : Text;
    activeScreen  : Text;
    activeAlerts  : Nat;
    systemsOnline : Nat;
  };
};
