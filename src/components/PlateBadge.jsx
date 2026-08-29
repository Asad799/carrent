export default function PlateBadge({ children, variant = "default", className = "" }) {
  const variantClass =
    variant === "light" ? "plate--light" : variant === "ghost" ? "plate--ghost" : "";

  return <span className={`plate ${variantClass} ${className}`.trim()}>{children}</span>;
}
