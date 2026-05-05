import CommonTypes "common";

module {
  public type Timestamp = CommonTypes.Timestamp;
  public type UserId = CommonTypes.UserId;
  public type Department = CommonTypes.Department;
  public type LogType = CommonTypes.LogType;
  public type CommandStatus = CommonTypes.CommandStatus;
  public type AlertSeverity = CommonTypes.AlertSeverity;

  // --- Log ---
  public type LogEntry = {
    id : Nat;
    timestamp : Timestamp;
    userId : UserId;
    department : ?Department;
    logType : LogType;
    message : Text;
    metadata : ?Text; // JSON-like extra data as text
  };

  public type LogFilter = {
    userId : ?UserId;
    department : ?Department;
    logType : ?LogType;
    fromTime : ?Timestamp;
    toTime : ?Timestamp;
    searchText : ?Text;
  };

  // --- Command ---
  public type Command = {
    id : Nat;
    issuedBy : UserId;
    department : Department;
    command : Text;
    parameters : ?Text;
    status : CommandStatus;
    issuedAt : Timestamp;
    resolvedAt : ?Timestamp;
    overriddenBy : ?UserId;
    overrideReason : ?Text;
  };

  // --- Module state ---
  public type ModuleState = {
    department : Department;
    moduleName : Text;
    enabled : Bool;
    updatedAt : Timestamp;
    updatedBy : UserId;
  };

  // --- Telemetry ---
  public type TelemetryPoint = {
    timestamp : Timestamp;
    metric : Text;
    value : Float;
    unit : Text;
  };

  // --- Alert ---
  public type Alert = {
    id : Nat;
    department : Department;
    severity : AlertSeverity;
    title : Text;
    message : Text;
    createdAt : Timestamp;
    acknowledged : Bool;
    acknowledgedBy : ?UserId;
    acknowledgedAt : ?Timestamp;
  };

  // --- Activity stream entry ---
  public type ActivityEntry = {
    id : Nat;
    timestamp : Timestamp;
    userId : UserId;
    department : ?Department;
    action : Text;
    details : ?Text;
  };
};
