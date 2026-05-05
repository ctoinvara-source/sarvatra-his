import Map "mo:core/Map";
import Int "mo:core/Int";
import AuthTypes "../types/auth";

module {
  public type User = AuthTypes.User;
  public type Session = AuthTypes.Session;
  public type UserInfo = AuthTypes.UserInfo;
  public type LoginResult = AuthTypes.LoginResult;
  public type CreateUserPayload = AuthTypes.CreateUserPayload;
  public type UpdateUserPayload = AuthTypes.UpdateUserPayload;

  /// Simple deterministic hash — XOR/shift chain over character codes
  public func hashPassword(plain : Text) : Text {
    var h : Nat = 5381;
    for (c in plain.toIter()) {
      let code = c.toNat32().toNat();
      h := ((h * 33) + code) % 4294967296; // keep within 32-bit range
    };
    // second pass for extra mixing (use addition instead of XOR since ^ not defined for Nat)
    var h2 : Nat = 0;
    for (c in plain.toIter()) {
      let code = c.toNat32().toNat();
      h2 := (h2 + h + code) % 4294967296;
      h := (h * 31 + code) % 4294967296;
    };
    "hash:" # h.toText() # ":" # h2.toText();
  };

  /// Verify plain text password against stored hash
  public func verifyPassword(plain : Text, storedHash : Text) : Bool {
    hashPassword(plain) == storedHash;
  };

  /// Generate unique session ID from userId + timestamp
  public func generateSessionId(userId : AuthTypes.UserId, now : Int) : AuthTypes.SessionId {
    let nowNat = if (now >= 0) { Int.abs(now) } else { 0 };
    "sess:" # userId # ":" # nowNat.toText();
  };

  /// Convert internal User to public UserInfo
  public func toUserInfo(u : User) : UserInfo {
    {
      id = u.id;
      role = u.role;
      department = u.department;
      isActive = u.isActive;
      displayName = u.displayName;
      createdAt = u.createdAt;
      lastLogin = u.lastLogin;
    };
  };

  /// Attempt login; returns Session on success
  public func login(
    users : Map.Map<AuthTypes.UserId, User>,
    sessions : Map.Map<AuthTypes.SessionId, Session>,
    username : Text,
    passwordHash : Text,
    now : Int,
  ) : LoginResult {
    switch (users.get(username)) {
      case null { #InvalidCredentials };
      case (?user) {
        if (not user.isActive) {
          return #UserInactive;
        };
        if (user.passwordHash != passwordHash) {
          return #InvalidCredentials;
        };
        user.lastLogin := ?now;
        let sessionId = generateSessionId(username, now);
        let eightHoursNs : Int = 8 * 60 * 60 * 1_000_000_000;
        let session : Session = {
          id = sessionId;
          userId = username;
          role = user.role;
          department = user.department;
          createdAt = now;
          expiresAt = now + eightHoursNs;
        };
        sessions.add(sessionId, session);
        #Ok(session);
      };
    };
  };

  /// Invalidate a session
  public func logout(
    sessions : Map.Map<AuthTypes.SessionId, Session>,
    sessionId : AuthTypes.SessionId,
  ) {
    sessions.remove(sessionId);
  };

  /// Validate session (mutating — removes expired); return UserInfo if valid and not expired
  public func validateSession(
    users : Map.Map<AuthTypes.UserId, User>,
    sessions : Map.Map<AuthTypes.SessionId, Session>,
    sessionId : AuthTypes.SessionId,
    now : Int,
  ) : ?UserInfo {
    switch (sessions.get(sessionId)) {
      case null { null };
      case (?sess) {
        if (sess.expiresAt < now) {
          sessions.remove(sessionId);
          return null;
        };
        switch (users.get(sess.userId)) {
          case null { null };
          case (?user) {
            if (not user.isActive) { null } else { ?toUserInfo(user) };
          };
        };
      };
    };
  };

  /// Read-only session check (no mutation — safe for query calls)
  public func checkSession(
    users : Map.Map<AuthTypes.UserId, User>,
    sessions : Map.Map<AuthTypes.SessionId, Session>,
    sessionId : AuthTypes.SessionId,
    now : Int,
  ) : ?UserInfo {
    switch (sessions.get(sessionId)) {
      case null { null };
      case (?sess) {
        if (sess.expiresAt < now) { return null };
        switch (users.get(sess.userId)) {
          case null { null };
          case (?user) {
            if (not user.isActive) { null } else { ?toUserInfo(user) };
          };
        };
      };
    };
  };

  /// Create a new user; returns false if id already exists
  public func createUser(
    users : Map.Map<AuthTypes.UserId, User>,
    payload : CreateUserPayload,
    now : Int,
  ) : Bool {
    if (users.containsKey(payload.id)) { return false };
    let user : User = {
      id = payload.id;
      var passwordHash = payload.passwordHash;
      var role = payload.role;
      var department = payload.department;
      var isActive = true;
      var displayName = payload.displayName;
      createdAt = now;
      var lastLogin = null;
    };
    users.add(payload.id, user);
    true;
  };

  /// Update an existing user; returns false if not found
  public func updateUser(
    users : Map.Map<AuthTypes.UserId, User>,
    userId : AuthTypes.UserId,
    payload : UpdateUserPayload,
  ) : Bool {
    switch (users.get(userId)) {
      case null { false };
      case (?user) {
        switch (payload.role) { case (?r) { user.role := r }; case null {} };
        switch (payload.department) { case (?d) { user.department := ?d }; case null {} };
        switch (payload.displayName) { case (?n) { user.displayName := n }; case null {} };
        switch (payload.isActive) { case (?a) { user.isActive := a }; case null {} };
        true;
      };
    };
  };

  /// Delete a user and all their sessions
  public func deleteUser(
    users : Map.Map<AuthTypes.UserId, User>,
    sessions : Map.Map<AuthTypes.SessionId, Session>,
    userId : AuthTypes.UserId,
  ) : Bool {
    if (not users.containsKey(userId)) { return false };
    users.remove(userId);
    // Remove all sessions belonging to this user
    let toRemove = sessions.entries()
      .filter(func((_, s) : (AuthTypes.SessionId, Session)) : Bool { s.userId == userId })
      .map(func((k, _) : (AuthTypes.SessionId, Session)) : AuthTypes.SessionId { k })
      .toArray();
    for (sid in toRemove.values()) {
      sessions.remove(sid);
    };
    true;
  };

  /// Reset password for a user
  public func resetPassword(
    users : Map.Map<AuthTypes.UserId, User>,
    userId : AuthTypes.UserId,
    newPasswordHash : Text,
  ) : Bool {
    switch (users.get(userId)) {
      case null { false };
      case (?user) {
        user.passwordHash := newPasswordHash;
        true;
      };
    };
  };

  /// List all users as public UserInfo
  public func getUsers(users : Map.Map<AuthTypes.UserId, User>) : [UserInfo] {
    users.values()
      .map(func(u : User) : UserInfo { toUserInfo(u) })
      .toArray();
  };

  /// Seed demo users into the map (call once at init)
  public func seedDemoUsers(
    users : Map.Map<AuthTypes.UserId, User>,
    now : Int,
  ) {
    let demos : [(Text, Text, AuthTypes.UserRole, ?AuthTypes.Department, Text)] = [
      ("admin",     hashPassword("admin123"),  #Admin,           null,                  "Administrator"),
      ("bhargav",   hashPassword("sarvatra1"), #MissionDirector, null,                  "K Bhargav Raju"),
      ("suhas",     hashPassword("sarvatra2"), #MissionDirector, null,                  "Suhas P"),
      ("pramath",   hashPassword("sarvatra3"), #Admin,           null,                  "KC Pramath Setty"),
      ("vedant",    hashPassword("sarvatra4"), #Engineer,        null,                  "R Vedant"),
      ("devesh",    hashPassword("sarvatra5"), #Engineer,        null,                  "V Devesh Prasad"),
      ("harigowda", hashPassword("sarvatra6"), #Engineer,        null,                  "Harigowda V"),
      ("kalpith",   hashPassword("sarvatra7"), #Engineer,        null,                  "Kalpith S Gowripur"),
      ("prithvi",   hashPassword("sarvatra8"), #Engineer,        null,                  "Prithvi"),
    ];
    for ((uid, pwHash, role, dept, displayName) in demos.values()) {
      if (not users.containsKey(uid)) {
        let user : User = {
          id = uid;
          var passwordHash = pwHash;
          var role = role;
          var department = dept;
          var isActive = true;
          var displayName = displayName;
          createdAt = now;
          var lastLogin = null;
        };
        users.add(uid, user);
      };
    };
  };
};
