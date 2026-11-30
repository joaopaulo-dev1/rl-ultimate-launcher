import { app, BrowserWindow, ipcMain } from "electron";
import { spawn } from "child_process";
import * as path from "path";
import * as fs from "fs";

// Known install locations to probe, in priority order. Never hard-coded
// as "the" path — first one that exists on disk wins, rest are ignored.
const RL_CANDIDATE_PATHS = [
  "C:\\Program Files\\Epic Games\\rocketleague\\Binaries\\Win64\\RocketLeague.exe",
  "C:\\Program Files (x86)\\Steam\\steamapps\\common\\rocketleague\\Binaries\\Win64\\RocketLeague.exe",
];

function resolveRocketLeaguePath(): string | null {
  for (const candidate of RL_CANDIDATE_PATHS) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: "#0d1117",
    webPreferences: {
      preload: path.join(__dirname, "../preload/preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    mainWindow.loadURL(devServerUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, "../renderer/index.html"));
  }
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

// Renderer asks main to launch RL — never the other way, main never
// pushes state into a game process it didn't start.
ipcMain.handle("launch-rocket-league", async () => {
  const exePath = resolveRocketLeaguePath();
  if (!exePath) {
    return { ok: false, reason: "not-found" as const };
  }
  const child = spawn(exePath, [], {
    detached: true,
    stdio: "ignore",
    cwd: path.dirname(exePath),
  });
  child.unref();
  return { ok: true as const, pid: child.pid };
});
