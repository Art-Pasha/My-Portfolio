import { ImageResponse } from "next/og";
import { getPortfolioData } from "@/lib/portfolio";

export const alt = "Pavlo Artemenko — Junior Frontend / Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const data = getPortfolioData();
  const topSkills = data.resume.techSkills.slice(0, 6);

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
          background:
            "linear-gradient(135deg, #090c11 0%, #141928 52%, #0c1718 100%)",
          color: "#f4f7fb",
          fontFamily: "sans-serif",
          position: "relative",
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
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #ff3b8d 0%, #4ade80 100%)",
                color: "#090c11",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
              }}
            >
              PA
            </div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "#4ade80",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              Portfolio &amp; ATS Resume
            </span>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              border: "2px solid rgba(74, 222, 128, 0.45)",
              background: "rgba(74, 222, 128, 0.12)",
              color: "#6ef3a3",
              fontSize: "19px",
              fontWeight: 700,
            }}
          >
            {data.profile.location.en}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 900,
              lineHeight: 1.05,
              background: "linear-gradient(90deg, #ff3b8d 0%, #4ade80 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {data.profile.name.en}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 700,
              color: "#f4f7fb",
            }}
          >
            {data.profile.role.en}
          </div>
          <div
            style={{
              fontSize: "23px",
              color: "#b9c5d8",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            {data.profile.tagline.en}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
          {topSkills.map((skill) => (
            <div
              key={skill}
              style={{
                padding: "10px 18px",
                borderRadius: "999px",
                background: "rgba(255, 59, 141, 0.14)",
                border: "1.5px solid rgba(255, 59, 141, 0.45)",
                color: "#f4f7fb",
                fontSize: "19px",
                fontWeight: 700,
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
