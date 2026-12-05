type Props = { children: React.ReactNode; tone: "tertiary" | "secondary" | "primary" | "quinary"; className?: string };

export default function SectionBadge({ children, tone, className = "" }: Props) {
  return (
    <p className={`section-badge section-badge-${tone} ${className}`}>
      <span>{children}</span>
      <i aria-hidden="true" />
    </p>
  );
}
