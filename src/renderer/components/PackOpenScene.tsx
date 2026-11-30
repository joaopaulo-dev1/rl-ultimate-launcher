import { useEffect, useState } from "react";
import type { InventoryItem } from "../state/store";
import { ParticleBurst } from "./ParticleBurst";

type Phase = "approach" | "anticipation" | "flip" | "revealed";

const TIMING = {
  approach: 600,
  anticipation: 900,
  flip: 450,
  revealHold: 2000,
} as const;

export function PackOpenScene({
  item,
  onDone,
}: {
  item: InventoryItem;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("approach");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let elapsed = 0;

    const schedule = (phaseName: Phase, afterMs: number) => {
      elapsed += afterMs;
      timers.push(setTimeout(() => setPhase(phaseName), elapsed));
    };

    schedule("anticipation", TIMING.approach);
    schedule("flip", TIMING.anticipation);
    schedule("revealed", TIMING.flip);
    timers.push(setTimeout(onDone, elapsed + TIMING.revealHold));

    return () => timers.forEach(clearTimeout);
  }, [item.id, onDone]);

  return (
    <div className={`pack-scene phase-${phase}`}>
      <div className={`pack-card tier-${item.rarity}`}>
        <div className="pack-card-face pack-card-front" />
        <div className="pack-card-face pack-card-back">
          <img src={item.iconUrl} alt={item.name} />
          <span>{item.name}</span>
        </div>
        {phase === "revealed" && <ParticleBurst tier={item.rarity} />}
      </div>
    </div>
  );
}
