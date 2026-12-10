import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

type SocialImageSize = { width: number; height: number };

export function createSocialImage(size: SocialImageSize) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 64px",
          position: "relative",
          overflow: "hidden",
          color: "#1b211b",
          backgroundColor: "#f7f7f3",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 470,
            height: 470,
            right: -132,
            top: -174,
            border: "1px solid #dfe4d9",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 350,
            height: 350,
            right: -72,
            top: -114,
            border: "1px solid #e5e9e0",
            borderRadius: "50%",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 13 }}>
            <div
              style={{
                width: 42,
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 14,
                background: "#1b211b",
                color: "#f7f7f3",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "-1px",
              }}
            >
              AA
            </div>
            <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "-0.4px" }}>abiralale.com.np</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: "#566052" }}>
            <span style={{ width: 8, height: 8, borderRadius: 8, background: "#66815d" }} />
            Kathmandu, Nepal
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 46, zIndex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                alignSelf: "flex-start",
                padding: "9px 13px",
                border: "1px solid #dfe4d9",
                borderRadius: 999,
                color: "#52624d",
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: "1.1px",
                textTransform: "uppercase",
              }}
            >
              React &amp; Django Developer
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: 24,
                fontSize: 66,
                lineHeight: 1.02,
                letterSpacing: "-3.6px",
                fontWeight: 700,
              }}
            >
              <span>Building useful</span>
              <span style={{ color: "#657d5b" }}>digital products.</span>
            </div>
            <div style={{ display: "flex", maxWidth: 620, marginTop: 20, color: "#586158", fontSize: 20, lineHeight: 1.45 }}>
              Full-stack development, from thoughtful interfaces to reliable APIs and deployment.
            </div>
            <div style={{ display: "flex", gap: 9, marginTop: 24 }}>
              {["React", "Next.js", "Django", "Python"].map((item) => (
                <span
                  key={item}
                  style={{
                    display: "flex",
                    padding: "8px 12px",
                    borderRadius: 999,
                    background: "#e9ede5",
                    color: "#354032",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              width: 230,
              height: 270,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flexShrink: 0,
              padding: 24,
              borderRadius: 24,
              color: "#f7f7f3",
              background: "#20271f",
              boxShadow: "0 22px 48px rgba(31, 39, 29, 0.14)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#b9c7b1", fontSize: 12, letterSpacing: 1.4 }}>
              <span>INDEPENDENT</span>
              <span>01 / 01</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: "-5px", lineHeight: 1 }}>AA</div>
              <div style={{ height: 1, background: "#586554", marginTop: 18, marginBottom: 15 }} />
              <div style={{ fontSize: 16, fontWeight: 600 }}>{DATA.name}</div>
              <div style={{ marginTop: 5, color: "#b9c7b1", fontSize: 13 }}>Founder at Ctrl Bits</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #dfe4d9", paddingTop: 16, color: "#687166", fontSize: 13, zIndex: 1 }}>
          <span>Web · Mobile · AI</span>
          <span>Full-stack developer · Kathmandu</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
