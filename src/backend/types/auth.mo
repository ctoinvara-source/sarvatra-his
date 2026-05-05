import CommonTypes "common";

module {
  public type UserRole = CommonTypes.UserRole;
  public type Department = CommonTypes.Department;
  public type Timestamp = CommonTypes.Timestamp;
  public type UserId = CommonTypes.UserId;
  public type SessionId = CommonTypes.SessionId;

  // --- User stored in backend ---
  public type User = {
    id : UserId;
    var passwordHash : Text;
    var role : UserRole;
    var department : ?Department;
    var isActive : Bool;
    var displayName : Text;
    createdAt : Timestamp;
    var lastLogin : ?Timestamp;
  };

  // --- Public user info returned over API (no var fields, no password) ---
  public type UserInfo = {
    id : UserId;
    role : UserRole;
    department : ?Department;
    isActive : Bool;
    displayName : Text;
    createdAt : Timestamp;
    lastLogin : ?Timestamp;
  };

  // --- Session ---
  public type Session = {
    id : SessionId;
    userId : UserId;
    role : UserRole;
    department : ?Department;
    createdAt : Timestamp;
    expiresAt : Timestamp;
  };

  // --- Auth result variants ---
  public type LoginResult = {
    #Ok : Session;
    #InvalidCredentials;
    #UserInactive;
  };

  // --- User creation / update payloads ---
  public type CreateUserPayload = {
    id : UserId;
    passwordHash : Text;
    role : UserRole;
    department : ?Department;
    displayName : Text;
  };

  public type UpdateUserPayload = {
    role : ?UserRole;
    department : ?Department;
    displayName : ?Text;
    isActive : ?Bool;
  };
};
