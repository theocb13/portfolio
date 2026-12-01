const clips = {
  circle: "circle(50% at 50% 50%)",
  triangle: "polygon(50% 4%, 98% 92%, 2% 92%)",
  hexagon: "polygon(25% 6%, 75% 6%, 100% 50%, 75% 94%, 25% 94%, 0% 50%)",
  octagon: "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
  pill: "inset(0 round 999px)",
};

export type ShapeKind = keyof typeof clips;

// Forme décorative en dégradé, inclinée en 3D, qui dérive lentement.
// depth : amplitude du mouvement avec la souris (négatif = sens inverse).
export default function Shape({
  kind,
  from,
  to,
  depth = 1,
  duration = 14,
  delay = 0,
  className = "",
}: {
  kind: ShapeKind;
  from: string;
  to: string;
  depth?: number;
  duration?: number;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`shape ${className}`} style={{ "--d": depth } as React.CSSProperties} aria-hidden="true">
      <span
        style={
          {
            background: `linear-gradient(135deg, ${from}, ${to})`,
            clipPath: clips[kind],
            "--t": `${duration}s`,
            "--delay": `${-delay}s`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}
