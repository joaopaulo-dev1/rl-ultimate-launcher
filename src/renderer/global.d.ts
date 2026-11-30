interface LauncherBridge {
  launchRocketLeague: () => Promise<
    { ok: true; pid: number | undefined } | { ok: false; reason: "not-found" }
  >;
}

declare global {
  interface Window {
    launcher: LauncherBridge;
  }
}

export {};
