import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AuthTypes "../types/auth";
import AuthLib "../lib/auth";

mixin (
  users : Map.Map<AuthTypes.UserId, AuthTypes.User>,
  sessions : Map.Map<AuthTypes.SessionId, AuthTypes.Session>,
) {

  // ── Authentication ────────────────────────────────────────────────────────

  /// Login with username + pre-hashed password; returns Session on success
  public shared func login(
    username : Text,
    passwordHash : Text,
  ) : async AuthTypes.LoginResult {
    let now = Time.now();
    AuthLib.login(users, sessions, username, passwordHash, now);
  };

  /// Logout and invalidate session
  public shared func logout(sessionId : AuthTypes.SessionId) : async () {
    AuthLib.logout(sessions, sessionId);
  };

  /// Validate a session token; returns UserInfo if valid
  public shared query func validateSession(
    sessionId : AuthTypes.SessionId
  ) : async ?AuthTypes.UserInfo {
    let now = Time.now();
    AuthLib.checkSession(users, sessions, sessionId, now);
  };

  // ── User management (admin-only) ──────────────────────────────────────────

  /// Return all users — requires valid session
  public shared func getUsers(
    sessionId : AuthTypes.SessionId
  ) : async [AuthTypes.UserInfo] {
    let now = Time.now();
    switch (AuthLib.validateSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?_info) { AuthLib.getUsers(users) };
    };
  };

  /// Create a new user — admin only
  public shared func createUser(
    sessionId : AuthTypes.SessionId,
    payload : AuthTypes.CreateUserPayload,
  ) : async Bool {
    let now = Time.now();
    switch (AuthLib.validateSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?info) {
        if (info.role != #Admin) {
          Runtime.trap("Forbidden: admin role required");
        };
        AuthLib.createUser(users, payload, now);
      };
    };
  };

  /// Update user fields — admin only
  public shared func updateUser(
    sessionId : AuthTypes.SessionId,
    userId : AuthTypes.UserId,
    payload : AuthTypes.UpdateUserPayload,
  ) : async Bool {
    let now = Time.now();
    switch (AuthLib.validateSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?info) {
        if (info.role != #Admin) {
          Runtime.trap("Forbidden: admin role required");
        };
        AuthLib.updateUser(users, userId, payload);
      };
    };
  };

  /// Delete a user — admin only
  public shared func deleteUser(
    sessionId : AuthTypes.SessionId,
    userId : AuthTypes.UserId,
  ) : async Bool {
    let now = Time.now();
    switch (AuthLib.validateSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?info) {
        if (info.role != #Admin) {
          Runtime.trap("Forbidden: admin role required");
        };
        AuthLib.deleteUser(users, sessions, userId);
      };
    };
  };

  /// Reset a user's password hash — admin only
  public shared func resetPassword(
    sessionId : AuthTypes.SessionId,
    userId : AuthTypes.UserId,
    newPasswordHash : Text,
  ) : async Bool {
    let now = Time.now();
    switch (AuthLib.validateSession(users, sessions, sessionId, now)) {
      case null { Runtime.trap("Unauthorized: invalid or expired session") };
      case (?info) {
        if (info.role != #Admin) {
          Runtime.trap("Forbidden: admin role required");
        };
        AuthLib.resetPassword(users, userId, newPasswordHash);
      };
    };
  };
};
