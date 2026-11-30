import { useState } from "react";
import { useLauncherStore, type Pack, type InventoryItem, type Rarity } from "../state/store";
import { PackOpenScene } from "./PackOpenScene";

const PACKS: Pack[] = [
  { id: "pack-bronze", name: "Pacote de Bronze", cost: 400, currency: "coins", itemCount: 3 },
  { id: "pack-gold", name: "Pacote de Ouro", cost: 1500, currency: "coins", itemCount: 5 },
  { id: "pack-premium", name: "Pacote Premium", cost: 60, currency: "credits", itemCount: 5 },
];

// Weighted roll — bronze pack skews low tier, premium skews high. Weights
// are per-pack so a 400-coin pack can't roll a hero item by accident.
const RARITY_WEIGHTS: Record<string, [Rarity, number][]> = {
  "pack-bronze": [["bronze", 70], ["silver", 25], ["gold", 5]],
  "pack-gold": [["silver", 40], ["gold", 50], ["totw", 10]],
  "pack-premium": [["gold", 50], ["totw", 25], ["icon", 15], ["hero", 10]],
};

function rollRarity(packId: string): Rarity {
  const table = RARITY_WEIGHTS[packId] ?? RARITY_WEIGHTS["pack-bronze"];
  const total = table.reduce((sum, [, w]) => sum + w, 0);
  let roll = Math.random() * total;
  for (const [rarity, weight] of table) {
    if (roll < weight) return rarity;
    roll -= weight;
  }
  return table[0][0];
}

function rollItem(packId: string): InventoryItem {
  const rarity = rollRarity(packId);
  return {
    id: `car-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: `Item ${rarity.toUpperCase()}`,
    rarity,
    iconUrl: "./assets/placeholder-car.svg",
  };
}

export function StoreScreen() {
  const coins = useLauncherStore((s) => s.coins);
  const credits = useLauncherStore((s) => s.credits);
  const spendCurrency = useLauncherStore((s) => s.spendCurrency);
  const addToInventory = useLauncherStore((s) => s.addToInventory);
  const [revealQueue, setRevealQueue] = useState<InventoryItem[]>([]);

  const openPack = (pack: Pack) => {
    if (!spendCurrency(pack)) return;
    const items = Array.from({ length: pack.itemCount }, () => rollItem(pack.id));
    setRevealQueue(items);
  };

  const onRevealDone = () => {
    setRevealQueue((queue) => {
      const [done, ...rest] = queue;
      if (done) addToInventory(done);
      return rest;
    });
  };

  if (revealQueue.length > 0) {
    return <PackOpenScene item={revealQueue[0]} onDone={onRevealDone} />;
  }

  return (
    <section className="store-screen">
      <h2 className="store-title">Loja</h2>
      <div className="store-pack-row">
        {PACKS.map((pack) => {
          const balance = pack.currency === "coins" ? coins : credits;
          const affordable = balance >= pack.cost;
          return (
            <button
              key={pack.id}
              className="store-pack-tile"
              disabled={!affordable}
              onClick={() => openPack(pack)}
            >
              <span className="store-pack-name">{pack.name}</span>
              <span className="store-pack-cost">
                {pack.cost} {pack.currency === "coins" ? "moedas" : "créditos"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
