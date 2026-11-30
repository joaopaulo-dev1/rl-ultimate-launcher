import type { Rarity } from "../state/store";

export const RARITY_STYLE: Record<Rarity, { border: string; glow: string; label: string }> = {
  bronze: { border: "var(--tier-bronze)", glow: "none", label: "Bronze" },
  silver: { border: "var(--tier-silver)", glow: "none", label: "Silver" },
  gold: { border: "var(--tier-gold)", glow: "0 0 10px #d4af3799", label: "Gold" },
  totw: { border: "var(--tier-totw)", glow: "0 0 14px #d4af37cc", label: "TOTW" },
  icon: { border: "var(--tier-icon)", glow: "0 0 16px #f5e7c1cc", label: "Icon" },
  hero: { border: "var(--tier-hero)", glow: "0 0 14px #1e4d3bcc", label: "Hero" },
};

export function ItemCard({
  name,
  rarity,
  iconUrl,
  onSelect,
}: {
  name: string;
  rarity: Rarity;
  iconUrl: string;
  onSelect?: () => void;
}) {
  const style = RARITY_STYLE[rarity];
  return (
    <button
      className="item-card"
      onClick={onSelect}
      style={{ borderColor: style.border, boxShadow: style.glow }}
    >
      <img src={iconUrl} alt={name} className="item-card-icon" />
      <span className="item-card-name">{name}</span>
      <span className="item-card-rarity">{style.label}</span>
    </button>
  );
}
