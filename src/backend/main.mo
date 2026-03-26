import Time "mo:core/Time";
import Map "mo:core/Map";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type ContactSubmission = {
    name : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactSubmission {
    public func compare(sub1 : ContactSubmission, sub2 : ContactSubmission) : Order.Order {
      Int.compare(sub1.timestamp, sub2.timestamp);
    };
  };

  let submissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func submitContact(name : Text, phone : Text, message : Text) : async Text {
    if (phone.size() < 6) { Runtime.trap("Phone number must be at least 6 characters.") };
    let timestamp = Time.now();
    let submission : ContactSubmission = {
      name;
      phone;
      message;
      timestamp;
    };

    let submissionId = (timestamp).toText();
    submissions.add(submissionId, submission);
    submissionId;
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.values().toArray().sort().reverse();
  };
};
