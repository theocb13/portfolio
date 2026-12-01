import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.brand} — Sites web pour commerces et artisans`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Aperçu affiché quand le lien du site est partagé (WhatsApp, LinkedIn, SMS…).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#121417", color: "#f5f4f0", padding: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 72, height: 72, borderRadius: 18, background: "#d6f264", color: "#121417", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>
            {site.brand.charAt(0)}
          </div>
          {site.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 80, lineHeight: 1.05, letterSpacing: -2, display: "flex", flexDirection: "column" }}>
            <span>Des sites web qui font</span>
            <span style={{ display: "flex" }}>
              venir des&nbsp;<span style={{ color: "#d6f264" }}>clients.</span>
            </span>
          </div>
          <div style={{ fontSize: 30, color: "rgba(245,244,240,0.75)", display: "flex" }}>
            {`${site.role} · ${site.area} · Dès 490 €`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
