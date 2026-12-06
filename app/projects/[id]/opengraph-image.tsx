import { ImageResponse } from "next/og";
import { PROJECTS } from "@/lib/constants";

export const alt = "Project by Muhammad Ali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card for every project page. A project with its own `image` overrides
 * this via generateMetadata; any project without one (including new ones added
 * to PROJECTS later) gets this branded card, so a shared link never shows a
 * bare title.
 */
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  const title = p?.title ?? "Muhammad Ali";
  const summary = p?.summary ?? "Full-Stack Developer & AI Specialist";
  const tech = (p?.tech ?? []).slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F0EAE1",
          display: "flex",
          flexDirection: "column",
          padding: "72px",
          position: "relative",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: "120px", background: "#B8A68F", display: "flex" }} />

        <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: "21px", color: "#6B6155", letterSpacing: "0.3em", textTransform: "uppercase" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "14px", background: "#1A1A18", display: "flex", alignItems: "center", justifyContent: "center", color: "#FDFBF7", fontWeight: 800, fontSize: "24px" }}>
            MK
          </div>
          {p?.category ?? "Project"}
        </div>

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: "24px", maxWidth: "930px" }}>
          <div style={{ fontSize: "74px", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.03em", color: "#1A1A18" }}>
            {title}
          </div>
          <div style={{ display: "flex", width: "160px", height: "3px", background: "#A8763C" }} />
          <div style={{ fontSize: "30px", lineHeight: 1.35, color: "#4A423A" }}>{summary}</div>
          <div style={{ display: "flex", gap: "12px", fontSize: "24px", color: "#875C2C", fontWeight: 600 }}>
            {tech.map((t, i) => (
              <span key={t} style={{ display: "flex", gap: "12px" }}>
                {i > 0 && <span style={{ color: "#A89C8A" }}>·</span>}
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
