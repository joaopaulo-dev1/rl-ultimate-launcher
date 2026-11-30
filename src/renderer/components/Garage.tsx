import { useLauncherStore } from "../state/store";
import { ItemCard } from "./ItemCard";

export function Garage() {
  const inventory = useLauncherStore((s) => s.inventory);
  const carItems = inventory.filter((i) => i.id.startsWith("car-"));

  return (
    <section className="garage-screen">
      <h2 className="garage-title">Garagem</h2>
      <div className="garage-slot-row">
        {carItems.length === 0 ? (
          <p className="hub-empty-hint">nenhum carro equipado ainda.</p>
        ) : (
          carItems.map((item) => (
            <ItemCard key={item.id} name={item.name} rarity={item.rarity} iconUrl={item.iconUrl} />
          ))
        )}
      </div>
    </section>
  );
}
