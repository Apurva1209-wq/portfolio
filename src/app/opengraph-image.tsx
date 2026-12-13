import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Apurva Sunil Patil | .NET Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#040714",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-140px",
            width: "620px",
            height: "620px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(139, 92, 246, 0.38) 0%, rgba(34, 211, 238, 0.14) 45%, rgba(4, 7, 20, 0) 72%)",
          }}
        />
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
              gap: "12px",
              color: "#22D3EE",
              fontSize: "20px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontFamily: "monospace",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#22D3EE",
              }}
            />
            <span>Apurva Sunil Patil</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#94A3B8",
              fontFamily: "monospace",
              letterSpacing: "2px",
            }}
          >
            Kharghar, Navi Mumbai
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#F8FAFC",
              lineHeight: 1.08,
              letterSpacing: "-2px",
            }}
          >
            .NET Developer
          </div>
          <div
            style={{
              fontSize: "32px",
              color: "#A78BFA",
              fontWeight: 600,
            }}
          >
            ASP.NET Core 8 • C# • EF Core • REST APIs • SQL • React
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              color: "#94A3B8",
              fontFamily: "monospace",
            }}
          >
            18+ REST APIs • 35% Faster SQL • MCA CGPA 9.45
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#22D3EE",
              fontFamily: "monospace",
            }}
          >
            apurvapatil.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
