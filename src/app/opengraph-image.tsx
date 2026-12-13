import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Apurva Patil | Full Stack Developer";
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
          backgroundColor: "#0B0B0D",
          padding: "60px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Peach Radial Glow in Corner */}
        <div
          style={{
            position: "absolute",
            top: "-150px",
            right: "-150px",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255, 184, 154, 0.25) 0%, rgba(11, 11, 13, 0) 70%)",
          }}
        />

        {/* Top Header */}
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
              color: "#FFB89A",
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
                backgroundColor: "#FFB89A",
              }}
            />
            <span>Apurva Patil</span>
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#8C8680",
              fontFamily: "monospace",
              letterSpacing: "2px",
            }}
          >
            Navi Mumbai, India
          </div>
        </div>

        {/* Center Main Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              color: "#EDE6E0",
              lineHeight: 1.1,
              letterSpacing: "-2px",
            }}
          >
            Full Stack Developer
          </div>
          <div
            style={{
              fontSize: "36px",
              color: "#FFB89A",
              fontWeight: 600,
              letterSpacing: "-0.5px",
            }}
          >
            ASP.NET Core • React • Next.js • Node.js • Three.js
          </div>
        </div>

        {/* Bottom Details */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              color: "#8C8680",
              fontFamily: "monospace",
            }}
          >
            Craft, Performance & Immersive Web Engineering
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#FFD3BD",
              fontFamily: "monospace",
            }}
          >
            apurvapatil.dev
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
