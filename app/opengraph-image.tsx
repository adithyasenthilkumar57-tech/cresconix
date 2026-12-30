import { ImageResponse } from "next/og";

export const alt = "CRESCONIX — Digital Solutions, Web Development, AI & Automation";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #05070c 0%, #0b1120 60%, #090d1a 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                background: "#3b82f6",
              }}
            />
            <span
              style={{
                fontSize: "28px",
                fontWeight: 800,
                letterSpacing: "0.08em",
              }}
            >
              CRESCONIX
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              color: "#60a5fa",
              border: "1px solid rgba(59, 130, 246, 0.35)",
              background: "rgba(59, 130, 246, 0.12)",
              borderRadius: "9999px",
              padding: "8px 18px",
            }}
          >
            Digital Solutions • Web • AI & Automation
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#f8fafc",
            }}
          >
            Engineering Digital Experiences That Move Businesses Forward.
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#94a3b8",
            }}
          >
            Websites, custom web applications, AI solutions, and business automation.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#cbd5e1",
          }}
        >
          <span>cresconix.vercel.app</span>
          <span style={{ color: "#f97316", fontWeight: 700 }}>
            11 Live Production Projects
          </span>
        </div>
      </div>
    ),
    size
  );
}
