module {
  // --- Primitives ---
  public type UserId = Text; // username as primary identifier
  public type SessionId = Text;
  public type Timestamp = Int; // nanoseconds from Time.now()

  // --- Roles & Departments ---
  public type UserRole = {
    #Admin;
    #MissionDirector;
    #Engineer;
    #Viewer;
  };

  public type Department = {
    #MissionDirector;
    #Navigation;
    #SystemsEngineering;
    #PowerThermal;
    #Robotics;
    #Communications;
    #AISoftware;
  };

  // --- Log / Activity types ---
  public type LogType = {
    #UserAction;
    #Command;
    #AIDecision;
    #Error;
    #Alert;
    #System;
  };

  // --- Command / Override status ---
  public type CommandStatus = {
    #Pending;
    #Executing;
    #Completed;
    #Overridden;
    #Failed;
  };

  // --- Alert severity ---
  public type AlertSeverity = {
    #Info;
    #Warning;
    #Critical;
  };
};
