import { useLauncherStore } from "../state/store";
import { TopNav } from "./TopNav";
import { RailItem } from "./RailItem";
import { ItemCard } from "./ItemCard";
import { Garage } from "./Garage";
import { StoreScreen } from "./Store";

const RAIL_TABS = [
  { id: "home", label: "Home" },
  { id: "garage", label: "Garagem" },
  { id: "market", label: "Mercado" },
  { id: "sbc", label: "Desafios" },
  { id: "store", label: "Loja" },
] as const;

export function Hub() {
  const activeTab = useLauncherStore((s) => s.activeTab);
  const setActiveTab = useLauncherStore((s) => s.setActiveTab);
  const inventory = useLauncherStore((s) => s.inventory);

  return (
    <div className="hub-grid">
      <TopNav />
      <aside className="hub-rail">
        {RAIL_TABS.map((tab) => (
          <RailItem
            key={tab.id}
            label={tab.label}
            active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          />
        ))}
      </aside>

      <main className="hub-content">
        {activeTab === "home" && (
          <>
            <div className="hub-hero-banner" />
            <div className="hub-card-grid">
              {inventory.map((item) => (
                <ItemCard key={item.id} name={item.name} rarity={item.rarity} iconUrl={item.iconUrl} />
              ))}
              {inventory.length === 0 && (
                <p className="hub-empty-hint">inventário vazio — abre um pacote na loja, spud.</p>
              )}
            </div>
          </>
        )}
        {activeTab === "garage" && <Garage />}
        {activeTab === "store" && <StoreScreen />}
        {activeTab === "market" && <p className="hub-empty-hint">mercado — rail vazio, próxima ordem.</p>}
        {activeTab === "sbc" && <p className="hub-empty-hint">desafios — rail vazio, próxima ordem.</p>}
      </main>
    </div>
  );
}
