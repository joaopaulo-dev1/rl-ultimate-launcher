import { useLauncherStore } from "../state/store";

export function CurrencyHUD() {
  const coins = useLauncherStore((s) => s.coins);
  const credits = useLauncherStore((s) => s.credits);

  return (
    <div className="currency-hud">
      <span className="currency-chip currency-coin">
        <span className="currency-icon">●</span>
        {coins.toLocaleString("pt-BR")}
      </span>
      <span className="currency-chip currency-credit">
        <span className="currency-icon">◆</span>
        {credits.toLocaleString("pt-BR")}
      </span>
    </div>
  );
}
