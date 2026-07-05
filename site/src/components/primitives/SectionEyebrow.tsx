import { fontMono } from "@/lib/utils";

type SectionEyebrowProps = {
  label: string;
  color: string;
  className?: string;
};

export function SectionEyebrow({ label, color, className }: SectionEyebrowProps) {
  return (
    <div
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontFamily: fontMono,
        fontSize: 12.5,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color,
        marginBottom: 18,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
      {label}
    </div>
  );
}
