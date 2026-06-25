import { contextBridge, ipcRenderer } from "electron";
import type { SessionCompletePayload } from "../main/notifications";
import type { StoredSettings } from "../main/storage";

const api = {
  getSettings: (): Promise<StoredSettings> => ipcRenderer.invoke("settings:get"),
  saveSettings: (settings: StoredSettings): Promise<StoredSettings> =>
    ipcRenderer.invoke("settings:save", settings),
  notifySessionComplete: (payload: SessionCompletePayload): Promise<void> =>
    ipcRenderer.invoke("notify:session-complete", payload),
  getAppVersion: (): Promise<string> => ipcRenderer.invoke("app:get-version")
};

contextBridge.exposeInMainWorld("cozyPomodoro", api);

export type CozyPomodoroApi = typeof api;
