import type { Rarity } from "../state/store";

// Burst density scales with tier so the "tell" reads before the flip lands —
// bronze gets a handful of dim motes, icon/hero gets the full sheet.
const TIER_PARTICLE_COUNT: Record<Rarity, number> = {
  bronze: 6,
  silver: 10,
  gold: 18,
  totw: 26,
  icon: 34,
  hero: 34,
};

export function ParticleBurst({ tier }: { tier: Rarity }) {
  const count = TIER_PARTICLE_COUNT[tier];
  const particles = Array.from({ length: count }, (_, i) => i);

  return (
    <div className={`particle-burst particle-burst-${tier}`}>
      {particles.map((i) => {
        const angle = (360 / count) * i;
        const distance = 60 + (i % 3) * 20;
        return (
          <span
            key={i}
            className="particle-dot"
            style={{
              transform: `rotate(${angle}deg) translateX(${distance}px)`,
              animationDelay: `${(i % 5) * 20}ms`,
            }}
          />
        );
      })}
    </div>
  );
}
