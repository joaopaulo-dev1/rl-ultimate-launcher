import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("launcher", {
  launchRocketLeague: () => ipcRenderer.invoke("launch-rocket-league"),
});
