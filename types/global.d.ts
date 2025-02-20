import { Timestamp } from "firebase-admin/firestore";

declare global {
  interface Date {
    toFirestore(): Timestamp;
  }
}

Date.prototype.toFirestore = function () {
  return Timestamp.fromDate(this);
};
