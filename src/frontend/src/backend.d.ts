import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface SitaraSimRun {
    id: bigint;
    status: string;
    vehicleType: string;
    windBias: number;
    maxPitch: number;
    maxVelocity: number;
    missionProfile: string;
    timestamp: bigint;
    maxYaw: number;
    maxRoll: number;
    maxAltitude: number;
    inputParams: string;
    simulationType: string;
    trajectoryPoints: string;
    dispersionStats: string;
}
export interface UserInfo {
    id: UserId;
    displayName: string;
    createdAt: Timestamp;
    role: UserRole;
    isActive: boolean;
    department?: Department;
    lastLogin?: Timestamp;
}
export interface RoboticsData {
    id: string;
    endEffectorX: number;
    endEffectorY: number;
    endEffectorZ: number;
    joint1: number;
    joint2: number;
    joint3: number;
    joint4: number;
    timestamp: bigint;
    payload: number;
}
export interface MissionData {
    id: string;
    crewStatus: string;
    completionPercent: number;
    timestamp: bigint;
    missionPhase: string;
    objectives: string;
    missionDuration: bigint;
}
export interface Session {
    id: SessionId;
    expiresAt: Timestamp;
    userId: UserId;
    createdAt: Timestamp;
    role: UserRole;
    department?: Department;
}
export interface SystemsData {
    id: string;
    thermalLoad: number;
    checksumValid: boolean;
    cpuLoad: number;
    memoryUsage: number;
    timestamp: bigint;
    powerBudget: number;
}
export interface AIDecision {
    id: bigint;
    status: string;
    decisionType: string;
    metadata: string;
    suggestion: string;
    timestamp: bigint;
    riskLevel: string;
}
export interface PowerData {
    id: string;
    temperature: number;
    coolingMode: string;
    batteryCharge: number;
    solarInput: number;
    powerLoad: number;
    timestamp: bigint;
}
export interface ScenarioProfile {
    id: bigint;
    vehicleType: string;
    missionDate: string;
    perigeeAltitude: number;
    missionName: string;
    totalDuration: number;
    trajectoryData: string;
    description: string;
    launchSite: string;
    objectives: string;
    apogeeAltitude: number;
}
export interface Alert {
    id: bigint;
    title: string;
    acknowledgedAt?: Timestamp;
    acknowledgedBy?: UserId;
    createdAt: Timestamp;
    acknowledged: boolean;
    message: string;
    severity: AlertSeverity;
    department: Department;
}
export interface TelemetryPoint {
    metric: string;
    value: number;
    unit: string;
    timestamp: Timestamp;
}
export interface CommunicationsData {
    id: string;
    uplinkFreq: number;
    signalStrength: number;
    downlinkFreq: number;
    dataRate: number;
    timestamp: bigint;
    encryptionStatus: string;
}
export type SessionId = string;
export interface SimResult {
    id: string;
    status: string;
    metric2Value: number;
    metric2Name: string;
    metric3Value: number;
    notes: string;
    timestamp: bigint;
    department: string;
    metric1Value: number;
    metric1Name: string;
    metric3Name: string;
}
export interface CreateUserPayload {
    id: UserId;
    displayName: string;
    role: UserRole;
    passwordHash: string;
    department?: Department;
}
export interface Command {
    id: bigint;
    status: CommandStatus;
    overriddenBy?: UserId;
    parameters?: string;
    command: string;
    issuedAt: Timestamp;
    issuedBy: UserId;
    department: Department;
    resolvedAt?: Timestamp;
    overrideReason?: string;
}
export interface UpdateUserPayload {
    displayName?: string;
    role?: UserRole;
    isActive?: boolean;
    department?: Department;
}
export type UserId = string;
export interface LogEntry {
    id: bigint;
    metadata?: string;
    userId: UserId;
    logType: LogType;
    message: string;
    timestamp: Timestamp;
    department?: Department;
}
export interface AIData {
    id: string;
    pipelineStatus: string;
    datasetSize: bigint;
    modelName: string;
    timestamp: bigint;
    inferenceLatency: number;
    accuracy: number;
}
export interface ModuleState {
    moduleName: string;
    enabled: boolean;
    updatedAt: Timestamp;
    updatedBy: UserId;
    department: Department;
}
export interface LogFilter {
    userId?: UserId;
    logType?: LogType;
    searchText?: string;
    toTime?: Timestamp;
    fromTime?: Timestamp;
    department?: Department;
}
export interface RoverState {
    x: number;
    y: number;
    z: number;
    id: string;
    vx: number;
    vy: number;
    vz: number;
    status: string;
    drag: number;
    mass: number;
    heading: number;
    speed: number;
    friction: number;
    timestamp: bigint;
    health: number;
}
export interface NavigationData {
    id: string;
    latitude: number;
    velocity: number;
    altitude: number;
    heading: number;
    longitude: number;
    timestamp: bigint;
    fuelLevel: number;
}
export type LoginResult = {
    __kind__: "Ok";
    Ok: Session;
} | {
    __kind__: "InvalidCredentials";
    InvalidCredentials: null;
} | {
    __kind__: "UserInactive";
    UserInactive: null;
};
export interface PhysicsSimRun {
    id: bigint;
    vehicleType: string;
    duration: number;
    collisionDetected: boolean;
    timestamp: bigint;
    trajectoryPoints: string;
    timeStep: number;
    riskZones: string;
}
export interface ActivityEntry {
    id: bigint;
    action: string;
    userId: UserId;
    timestamp: Timestamp;
    details?: string;
    department?: Department;
}
export enum AlertSeverity {
    Info = "Info",
    Critical = "Critical",
    Warning = "Warning"
}
export enum CommandStatus {
    Failed = "Failed",
    Executing = "Executing",
    Completed = "Completed",
    Overridden = "Overridden",
    Pending = "Pending"
}
export enum Department {
    PowerThermal = "PowerThermal",
    Navigation = "Navigation",
    SystemsEngineering = "SystemsEngineering",
    AISoftware = "AISoftware",
    MissionDirector = "MissionDirector",
    Robotics = "Robotics",
    Communications = "Communications"
}
export enum LogType {
    Error_ = "Error",
    System = "System",
    Command = "Command",
    Alert = "Alert",
    AIDecision = "AIDecision",
    UserAction = "UserAction"
}
export enum UserRole {
    Viewer = "Viewer",
    Engineer = "Engineer",
    MissionDirector = "MissionDirector",
    Admin = "Admin"
}
export interface backendInterface {
    acknowledgeAlert(sessionId: SessionId, alertId: bigint): Promise<boolean>;
    addLog(sessionId: SessionId, department: Department | null, logType: LogType, message: string, metadata: string | null): Promise<bigint>;
    createAlert(sessionId: SessionId, department: Department, severity: AlertSeverity, title: string, message: string): Promise<bigint>;
    createUser(sessionId: SessionId, payload: CreateUserPayload): Promise<boolean>;
    deleteUser(sessionId: SessionId, userId: UserId): Promise<boolean>;
    getAIData(): Promise<Array<AIData>>;
    getAIDecisions(n: bigint): Promise<Array<AIDecision>>;
    getActivityStream(sessionId: SessionId, limit: bigint): Promise<Array<ActivityEntry>>;
    getAlerts(sessionId: SessionId, department: Department | null): Promise<Array<Alert>>;
    getCommands(sessionId: SessionId, department: Department | null): Promise<Array<Command>>;
    getCommunicationsData(): Promise<Array<CommunicationsData>>;
    getLogs(sessionId: SessionId, filter: LogFilter): Promise<Array<LogEntry>>;
    getMissionData(): Promise<Array<MissionData>>;
    getModuleStates(sessionId: SessionId): Promise<Array<ModuleState>>;
    getNavigationData(): Promise<Array<NavigationData>>;
    getPhysicsSimRuns(n: bigint): Promise<Array<PhysicsSimRun>>;
    getPowerData(): Promise<Array<PowerData>>;
    getRecentAIDecisions(n: bigint): Promise<Array<AIDecision>>;
    getRoboticsData(): Promise<Array<RoboticsData>>;
    getRoverHistory(n: bigint): Promise<Array<RoverState>>;
    getScenarioProfiles(): Promise<Array<ScenarioProfile>>;
    getSimResults(department: string | null): Promise<Array<SimResult>>;
    getSitaraSimRuns(): Promise<Array<SitaraSimRun>>;
    getSystemsData(): Promise<Array<SystemsData>>;
    getTelemetry(sessionId: SessionId, department: Department, metric: string): Promise<Array<TelemetryPoint>>;
    getUsers(sessionId: SessionId): Promise<Array<UserInfo>>;
    issueCommand(sessionId: SessionId, department: Department, command: string, parameters: string | null): Promise<bigint>;
    login(username: string, passwordHash: string): Promise<LoginResult>;
    logout(sessionId: SessionId): Promise<void>;
    overrideCommand(sessionId: SessionId, commandId: bigint, reason: string): Promise<boolean>;
    resetPassword(sessionId: SessionId, userId: UserId, newPasswordHash: string): Promise<boolean>;
    saveAIData(data: AIData): Promise<AIData>;
    saveAIDecision(decision: AIDecision): Promise<bigint>;
    saveCommunicationsData(data: CommunicationsData): Promise<CommunicationsData>;
    saveMissionData(data: MissionData): Promise<MissionData>;
    saveNavigationData(data: NavigationData): Promise<NavigationData>;
    savePhysicsSimRun(simRun: PhysicsSimRun): Promise<bigint>;
    savePowerData(data: PowerData): Promise<PowerData>;
    saveRoboticsData(data: RoboticsData): Promise<RoboticsData>;
    saveRoverState(state: RoverState): Promise<RoverState>;
    saveSimResult(result: SimResult): Promise<SimResult>;
    saveSitaraSimRun(simRun: SitaraSimRun): Promise<bigint>;
    saveSystemsData(data: SystemsData): Promise<SystemsData>;
    searchLogs(sessionId: SessionId, searchTerm: string): Promise<Array<LogEntry>>;
    toggleModule(sessionId: SessionId, department: Department, moduleName: string, enabled: boolean): Promise<void>;
    updateUser(sessionId: SessionId, userId: UserId, payload: UpdateUserPayload): Promise<boolean>;
    validateSession(sessionId: SessionId): Promise<UserInfo | null>;
}
