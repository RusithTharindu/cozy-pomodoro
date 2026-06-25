import { Notification } from "electron";

export type SessionCompletePayload = {
  mode: "focus" | "shortBreak" | "longBreak";
  nextMode: "focus" | "shortBreak" | "longBreak";
};

export function notifySessionComplete(payload: SessionCompletePayload): void {
  const title = "Session complete";
  const body = payload.nextMode === "focus" ? "Ready for the next focus session." : "Time for a break.";

  if (Notification.isSupported()) {
    new Notification({ title, body }).show();
  }
}
