import PlateBadge from "./PlateBadge.jsx";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
  dark = false,
}) {
  return (
    <div className={`section-head${center ? " center" : ""}`}>
      {eyebrow && (
        <PlateBadge variant={dark ? "ghost" : "light"} className="eyebrow">
          {eyebrow}
        </PlateBadge>
      )}
      <h2 className="h2">{title}</h2>
      {description && <p className="lede" style={center ? { margin: "16px auto 0" } : { marginTop: 16 }}>{description}</p>}
    </div>
  );
}
