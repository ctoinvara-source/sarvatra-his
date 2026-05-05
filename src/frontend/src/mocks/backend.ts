import type { backendInterface } from "../backend";
import {
  AlertSeverity,
  CommandStatus,
  Department,
  LogType,
  UserRole,
} from "../backend";

export const mockBackend: backendInterface = {
  acknowledgeAlert: async () => true,
  addLog: async () => BigInt(1),
  createAlert: async () => BigInt(1),
  createUser: async () => true,
  deleteUser: async () => true,

  getAIData: async () => [
    {
      id: "ai-001",
      pipelineStatus: "ACTIVE",
      datasetSize: BigInt(1500000),
      modelName: "SARVATRA-NAV-v2.1",
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      inferenceLatency: 12.4,
      accuracy: 97.8,
    },
  ],

  getActivityStream: async () => [
    {
      id: BigInt(1),
      action: "system_init",
      userId: "system",
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      details: "SARVATRA boot sequence complete",
    },
  ],

  getAlerts: async () => [
    {
      id: BigInt(1),
      title: "Telemetry Nominal",
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      acknowledged: false,
      message: "All systems operating within normal parameters",
      severity: AlertSeverity.Info,
      department: Department.Navigation,
    },
  ],

  getCommands: async () => [
    {
      id: BigInt(1),
      status: CommandStatus.Completed,
      command: "INIT_SEQUENCE",
      issuedAt: BigInt(Date.now()) * BigInt(1000000),
      issuedBy: "admin",
      department: Department.MissionDirector,
    },
  ],

  getCommunicationsData: async () => [
    {
      id: "comm-001",
      uplinkFreq: 2025.5,
      signalStrength: -82.3,
      downlinkFreq: 2200.0,
      dataRate: 8192,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      encryptionStatus: "AES-256 ACTIVE",
    },
  ],

  getLogs: async () => [
    {
      id: BigInt(1),
      userId: "system",
      logType: LogType.System,
      message: "SARVATRA system initialised",
      timestamp: BigInt(Date.now()) * BigInt(1000000),
    },
  ],

  getMissionData: async () => [
    {
      id: "mission-001",
      crewStatus: "ALL_NOMINAL",
      completionPercent: 42,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      missionPhase: "ORBIT_INSERTION",
      objectives: "Primary: Lunar orbit insertion. Secondary: Surface mapping.",
      missionDuration: BigInt(86400000000000),
    },
  ],

  getModuleStates: async () => [
    {
      moduleName: "SITARA_SIM",
      enabled: true,
      updatedAt: BigInt(Date.now()) * BigInt(1000000),
      updatedBy: "admin",
      department: Department.Navigation,
    },
    {
      moduleName: "TELEMETRY",
      enabled: true,
      updatedAt: BigInt(Date.now()) * BigInt(1000000),
      updatedBy: "admin",
      department: Department.SystemsEngineering,
    },
  ],

  getNavigationData: async () => [
    {
      id: "nav-001",
      latitude: 13.7234,
      velocity: 7812.4,
      altitude: 408.5,
      heading: 285.6,
      longitude: 80.2277,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      fuelLevel: 68.4,
    },
  ],

  getPowerData: async () => [
    {
      id: "pow-001",
      temperature: 23.4,
      coolingMode: "PASSIVE",
      batteryCharge: 87.3,
      solarInput: 4200,
      powerLoad: 3850,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
    },
  ],

  getRoboticsData: async () => [
    {
      id: "rob-001",
      endEffectorX: 0.452,
      endEffectorY: -0.231,
      endEffectorZ: 1.085,
      joint1: 45.2,
      joint2: -30.1,
      joint3: 90.0,
      joint4: 12.5,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      payload: 2.4,
    },
  ],

  getScenarioProfiles: async () => [
    {
      id: BigInt(1),
      vehicleType: "PSLV-C50",
      missionDate: "2024-12-17",
      perigeeAltitude: 508.0,
      missionName: "CMS-01 Mission",
      totalDuration: 1170,
      trajectoryData: "{}",
      description: "Communication satellite to GSO transfer orbit",
      launchSite: "SDSC SHAR, Sriharikota",
      objectives: "Deliver CMS-01 to GSO, demonstrate ISRO reliability",
      apogeeAltitude: 35750.0,
    },
  ],

  getSimResults: async () => [
    {
      id: "sim-001",
      status: "COMPLETED",
      metric2Value: 7812.4,
      metric2Name: "Max Velocity (m/s)",
      metric3Value: 1.02,
      notes: "Nominal trajectory — all constraints satisfied",
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      department: "Navigation",
      metric1Value: 450.2,
      metric1Name: "Max Altitude (km)",
      metric3Name: "Burn Efficiency",
    },
  ],

  getSitaraSimRuns: async () => [
    {
      id: BigInt(1),
      status: "COMPLETED",
      vehicleType: "PSLV-C50",
      windBias: 2.5,
      maxPitch: 12.4,
      maxVelocity: 7812,
      missionProfile: "LEO_NOMINAL",
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      maxYaw: 3.1,
      maxRoll: 1.8,
      maxAltitude: 508,
      inputParams: '{"launchAzimuth": 104.5, "pitchoverTime": 15}',
      simulationType: "6DOF_TRAJECTORY",
      trajectoryPoints: "[]",
      dispersionStats: '{"3sigma_range": 4.2}',
    },
  ],

  getSystemsData: async () => [
    {
      id: "sys-001",
      thermalLoad: 1840,
      checksumValid: true,
      cpuLoad: 34.2,
      memoryUsage: 61.7,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
      powerBudget: 4200,
    },
  ],

  getTelemetry: async () => [
    {
      metric: "altitude",
      value: 408.5,
      unit: "km",
      timestamp: BigInt(Date.now()) * BigInt(1000000),
    },
  ],

  getUsers: async () => [
    {
      id: "admin",
      displayName: "Admin",
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      role: UserRole.Admin,
      isActive: true,
    },
    {
      id: "bhargav",
      displayName: "K Bhargav Raju",
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      role: UserRole.Engineer,
      isActive: true,
      department: Department.SystemsEngineering,
    },
  ],

  getAIDecisions: async () => [],
  getPhysicsSimRuns: async () => [],
  getRecentAIDecisions: async () => [],
  getRoverHistory: async () => [],
  saveAIDecision: async () => BigInt(1),
  savePhysicsSimRun: async () => BigInt(1),
  saveRoverState: async (state) => state,

  issueCommand: async () => BigInt(1),
  login: async () => ({
    __kind__: "InvalidCredentials" as const,
    InvalidCredentials: null,
  }),
  logout: async () => undefined,
  overrideCommand: async () => true,
  resetPassword: async () => true,

  saveAIData: async (data) => data,
  saveCommunicationsData: async (data) => data,
  saveMissionData: async (data) => data,
  saveNavigationData: async (data) => data,
  savePowerData: async (data) => data,
  saveRoboticsData: async (data) => data,
  saveSimResult: async (result) => result,
  saveSitaraSimRun: async () => BigInt(2),
  saveSystemsData: async (data) => data,
  searchLogs: async () => [],
  toggleModule: async () => undefined,
  updateUser: async () => true,
  validateSession: async () => null,
};
