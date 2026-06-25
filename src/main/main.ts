import { app, BrowserWindow, ipcMain } from "electron";
import { join } from "node:path";
import { notifySessionComplete, type SessionCompletePayload } from "./notifications";
import { registerAppMenu } from "./menu";
import { readSettings, saveSettings, type StoredSettings } from "./storage";
import { registerTray } from "./tray";

let mainWindow: BrowserWindow | null = null;

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 980,
    height: 700,
    minWidth: 720,
    minHeight: 520,
    title: "Cozy Pomodoro",
    backgroundColor: "#f3d7a3",
    webPreferences: {
      preload: join(__dirname, "../preload/index.mjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL);
  } else {
    mainWindow.loadFile(join(__dirname, "../renderer/index.html"));
  }
}

function registerIpc(): void {
  ipcMain.handle("settings:get", () => readSettings());
  ipcMain.handle("settings:save", (_event, settings: StoredSettings) => saveSettings(settings));
  ipcMain.handle("app:get-version", () => app.getVersion());
  ipcMain.handle("notify:session-complete", (_event, payload: SessionCompletePayload) => {
    notifySessionComplete(payload);
  });
}

app.whenReady().then(() => {
  registerIpc();
  registerAppMenu();
  registerTray();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
