import Int "mo:core/Int";
import Float "mo:core/Float";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import AccessControl "mo:caffeineai-authorization/access-control";



actor {
  // Types
  module UserConfig {
    public type T = {
      contactName : Text;
      contactPhone : Text;
      theme : Text;
    };

    public func compare(config1 : T, config2 : T) : Order.Order {
      switch (Text.compare(config1.contactName, config2.contactName)) {
        case (#equal) {
          switch (Text.compare(config1.contactPhone, config2.contactPhone)) {
            case (#equal) { Text.compare(config1.theme, config2.theme) };
            case (order) { order };
          };
        };
        case (order) { order };
      };
    };

    public func default() : T {
      {
        contactName = "";
        contactPhone = "";
        theme = "dark";
      };
    };
  };

  module AccessCode {
    public type T = {
      plan : Text;
      used : Bool;
    };

    public func compare(a : T, b : T) : Order.Order {
      switch (Text.compare(a.plan, b.plan)) {
        case (#equal) { Bool.compare(a.used, b.used) };
        case (order) { order };
      };
    };
  };

  type AlertLog = {
    timestamp : Int;
    latitude : Float;
    longitude : Float;
  };

  // TrackingSession intentionally does NOT include `opened`
  // to preserve stable variable compatibility with previous versions.
  // The `opened` flag is stored separately in `trackingOpened`.
  type TrackingSession = {
    lat : Float;
    lng : Float;
    active : Bool;
    startedAt : Int;
    updatedAt : Int;
  };

  public type UserProfile = {
    name : Text;
  };

  // Persistent storage
  let userConfigs = Map.empty<Principal, UserConfig.T>();
  let alertLogs = Map.empty<Principal, [AlertLog]>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let accessCodes = Map.empty<Text, AccessCode.T>();
  let trackingSessions = Map.empty<Text, TrackingSession>();
  // Separate map for tracking link open status (avoids stable type migration)
  let trackingOpened = Map.empty<Text, Bool>();

  var ratingSum = 0;
  var ratingCount = 0;
  // Distribution: index 0 = 1 star, index 1 = 2 stars, ... index 4 = 5 stars
  var ratingDist = [var 0, 0, 0, 0, 0];

  // Authorization system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState, null);

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // User config management
  public shared ({ caller }) func saveUserConfig(contactName : Text, contactPhone : Text, theme : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save configs");
    };

    let config : UserConfig.T = {
      contactName;
      contactPhone;
      theme;
    };
    userConfigs.add(caller, config);
  };

  public query ({ caller }) func getUserConfig() : async UserConfig.T {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access configs");
    };

    switch (userConfigs.get(caller)) {
      case (null) { UserConfig.default() };
      case (?config) { config };
    };
  };

  // Alert logging
  public shared ({ caller }) func logAlert(latitude : Float, longitude : Float) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log alerts");
    };

    let alert : AlertLog = {
      timestamp = Time.now();
      latitude;
      longitude;
    };

    let currentLogs = switch (alertLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs };
    };

    alertLogs.add(caller, currentLogs.concat([alert]));
  };

  public query ({ caller }) func getAlertHistory() : async [AlertLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access alert history");
    };

    switch (alertLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs };
    };
  };

  // Static content - public access
  public query ({ caller }) func getAboutContent() : async Text {
    "Ce widget a ete developpe pour ameliorer votre securite personnelle. Il vous permet d'envoyer facilement des alertes a vos contacts d'urgence via WhatsApp.";
  };

  public query ({ caller }) func getIntegrationConfig() : async Text {
    "Pour integrer ce widget, ajoutez simplement un lien sur votre page d'accueil de smartphone. Aucune configuration supplementaire n'est requise.";
  };

  // Rating system
  public shared ({ caller }) func submitRating(score : Nat) : async () {
    if (score < 1 or score > 5) {
      Runtime.trap("Rating must be between 1 and 5");
    };
    ratingSum += score;
    ratingCount += 1;
    switch (score) {
      case (1) { ratingDist[0] += 1 };
      case (2) { ratingDist[1] += 1 };
      case (3) { ratingDist[2] += 1 };
      case (4) { ratingDist[3] += 1 };
      case (5) { ratingDist[4] += 1 };
      case (_) { ratingDist[0] += 1 };
    };
  };

  public query ({ caller }) func getRatingStats() : async { average : Float; votes : Nat } {
    let average = if (ratingCount == 0) { 0.0 } else {
      ratingSum.toFloat() / ratingCount.toFloat();
    };
    { average; votes = ratingCount };
  };

  // Returns [count1star, count2stars, count3stars, count4stars, count5stars]
  public query ({ caller }) func getRatingDistribution() : async [Nat] {
    [ratingDist[0], ratingDist[1], ratingDist[2], ratingDist[3], ratingDist[4]];
  };

  // Access codes system
  public shared ({ caller }) func addAccessCode(code : Text, plan : Text, adminToken : Text) : async Bool {
    if (adminToken != "ALERTES_ADMIN_2024") {
      Runtime.trap("Unauthorized: Invalid admin token");
    };

    if (accessCodes.containsKey(code)) {
      return false;
    };

    let codeData : AccessCode.T = {
      plan;
      used = false;
    };

    accessCodes.add(code, codeData);
    true;
  };

  public query ({ caller }) func redeemCode(code : Text) : async { ok : Bool; plan : Text } {
    // Code passe-partout pour tester toutes les formules
    if (code == "DEMO-ALERTES-2026") {
      return { ok = true; plan = "securite_plus" };
    };
    if (code == "TEST-ESNT-2026") {
      return { ok = true; plan = "essentiel" };
    };
    if (code == "TEST-PRO0-2026") {
      return { ok = true; plan = "pro" };
    };
    if (code == "TEST-SECU-2026") {
      return { ok = true; plan = "securite_plus" };
    };
    switch (accessCodes.get(code)) {
      case (null) { { ok = false; plan = "" } };
      case (?codeData) {
        if (codeData.used) {
          { ok = false; plan = "" };
        } else {
          let updatedCode : AccessCode.T = {
            plan = codeData.plan;
            used = true;
          };
          accessCodes.add(code, updatedCode);
          { ok = true; plan = codeData.plan };
        };
      };
    };
  };

  // GPS Tracking system
  public shared func startTracking(trackingId : Text, lat : Float, lng : Float) : async () {
    let session : TrackingSession = {
      lat;
      lng;
      active = true;
      startedAt = Time.now();
      updatedAt = Time.now();
    };
    trackingSessions.add(trackingId, session);
    trackingOpened.add(trackingId, false);
  };

  public shared func updateTracking(trackingId : Text, lat : Float, lng : Float) : async () {
    switch (trackingSessions.get(trackingId)) {
      case (null) {};
      case (?session) {
        let updated : TrackingSession = {
          lat;
          lng;
          active = true;
          startedAt = session.startedAt;
          updatedAt = Time.now();
        };
        trackingSessions.add(trackingId, updated);
      };
    };
  };

  public shared func stopTracking(trackingId : Text) : async () {
    switch (trackingSessions.get(trackingId)) {
      case (null) {};
      case (?session) {
        let updated : TrackingSession = {
          lat = session.lat;
          lng = session.lng;
          active = false;
          startedAt = session.startedAt;
          updatedAt = Time.now();
        };
        trackingSessions.add(trackingId, updated);
      };
    };
  };

  public query func getTracking(trackingId : Text) : async ?{ lat : Float; lng : Float; active : Bool; startedAt : Int; updatedAt : Int; opened : Bool } {
    switch (trackingSessions.get(trackingId)) {
      case (null) { null };
      case (?session) {
        let opened = switch (trackingOpened.get(trackingId)) {
          case (null) { false };
          case (?v) { v };
        };
        ?{
          lat = session.lat;
          lng = session.lng;
          active = session.active;
          startedAt = session.startedAt;
          updatedAt = session.updatedAt;
          opened;
        };
      };
    };
  };

  // Mark tracking link as opened by the recipient
  public shared func markTrackingOpened(trackingId : Text) : async () {
    trackingOpened.add(trackingId, true);
  };

  // Check if tracking link was opened by recipient
  public query func isTrackingOpened(trackingId : Text) : async Bool {
    switch (trackingOpened.get(trackingId)) {
      case (null) { false };
      case (?v) { v };
    };
  };
};
