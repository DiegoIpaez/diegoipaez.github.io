import { ImageResponse } from "next/og";
import { PROFILE, SITE_URL } from "@/utils/constants/profile.constant";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${PROFILE.name} — ${PROFILE.roleEs}`;

const STACK = [
  "Next.js",
  "NestJS",
  "TypeScript",
  "PostgreSQL",
  "React",
  "Python",
];

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 76px",
          background:
            "linear-gradient(135deg, #14181a 0%, #1b2022 55%, #0f1214 100%)",
          color: "#eceae7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#a6aeaf",
          }}
        >
          <span>Portfolio / {new Date().getFullYear()}</span>
          <span style={{ color: "#6f93ff" }}>
            {SITE_URL.replace(/^https?:\/\//, "")}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 1,
            }}
          >
            <span>Diego Iván</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -5,
              lineHeight: 1,
              color: "#6f93ff",
            }}
          >
            <span>Páez</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 32,
              color: "#eceae7",
            }}
          >
            <span>Desarrollador Full Stack &amp; Tech Lead</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #2a3133",
            paddingTop: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              fontSize: 18,
              color: "#a6aeaf",
            }}
          >
            {STACK.map((item) => (
              <span
                key={item}
                style={{
                  display: "flex",
                  padding: "8px 14px",
                  border: "1px solid #2a3133",
                  borderRadius: 999,
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <span style={{ display: "flex", fontSize: 18, color: "#7f888a" }}>
            Tucumán, Argentina
          </span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
