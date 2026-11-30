export function RailItem({
  label,
  active,
  onClick,
}: {
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button className={`rail-item ${active ? "rail-item-active" : ""}`} onClick={onClick}>
      <span className="rail-item-label">{label}</span>
    </button>
  );
}
