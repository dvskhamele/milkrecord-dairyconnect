import { Section } from "@react-email/components";

interface EmailLogoProps {
  onDark?: boolean;
  align?: "left" | "center";
  marginBottom?: string;
}

export default function EmailLogo({
  onDark = false,
  align = "left",
  marginBottom = "16px",
}: EmailLogoProps) {
  return (
    <Section style={{ marginBottom, textAlign: align }}>
      <span
        style={{
          fontFamily: "Arial, sans-serif",
          fontSize: "26px",
          fontWeight: "bold",
          color: onDark ? "#ffffff" : "#1E40AF",
          verticalAlign: "middle",
        }}
      >
        DairyConnect
      </span>
    </Section>
  );
}
