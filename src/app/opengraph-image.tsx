import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

/*
 * Social share card (Open Graph + Twitter). Rendered once at build time, then
 * served as a static PNG. Next.js adds the og:image / twitter:image tags.
 *
 * Satori (next/og) can't read the site's variable WOFF2 fonts, so `_og/` holds
 * static TTF copies of the same faces, plus a small square portrait.
 */

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const C = {
  cream: "#fff7ec",
  paper: "#fffdf8",
  ink: "#2b2042",
  inkSoft: "#5f5578",
  lavender: "#cdbdff",
  lavenderSoft: "#ece5ff",
  purple: "#6c4cf1",
  coral: "#ff8466",
  coralDisplay: "#d64f2a",
  butter: "#ffdf7e",
  mint: "#9fe3c6",
  pink: "#ffb2d0",
};

const asset = (file: string) => readFile(join(process.cwd(), "src/app/_og", file));

function Sparkle({ size: s, color, style }: { size: number; color: string; style?: React.CSSProperties }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" style={style}>
      <path
        d="M12 1.5c.6 4.9 3.6 9 10.5 10.5-6.9 1.5-9.9 5.6-10.5 10.5C11.4 17.6 8.4 13.5 1.5 12 8.4 10.5 11.4 6.4 12 1.5Z"
        fill={color}
        stroke={C.ink}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default async function Image() {
  const [fraunces, frauncesItalic, instrument, caveat, portrait] = await Promise.all([
    asset("og-fraunces-600.ttf"),
    asset("og-fraunces-italic-600.ttf"),
    asset("og-instrument-500.ttf"),
    asset("og-caveat-600.ttf"),
    asset("portrait.jpg"),
  ]);
  const photo = `data:image/jpeg;base64,${portrait.toString("base64")}`;
  const domain = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://mayadashaaban.dev").host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: C.cream,
          fontFamily: "Instrument Sans",
          color: C.ink,
        }}
      >
        {/* soft background blobs */}
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -190,
            width: 620,
            height: 620,
            borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%",
            backgroundColor: `${C.lavender}88`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -170,
            bottom: -230,
            width: 480,
            height: 480,
            borderRadius: "42% 58% 63% 37% / 41% 44% 56% 59%",
            backgroundColor: `${C.butter}99`,
          }}
        />

        {/* copy */}
        <div style={{ display: "flex", flexDirection: "column", padding: "46px 0 0 80px", width: 720 }}>
          <div style={{ fontFamily: "Caveat", fontSize: 44, color: C.purple, lineHeight: 1 }}>Hi there, I&apos;m</div>

          <div
            style={{
              fontFamily: "Fraunces",
              fontSize: 132,
              lineHeight: 0.92,
              letterSpacing: "-0.045em",
              marginTop: 14,
            }}
          >
            Mayada
          </div>
          <div style={{ display: "flex", position: "relative", alignSelf: "flex-start" }}>
            <div
              style={{
                fontFamily: "Fraunces Italic",
                fontStyle: "italic",
                fontSize: 132,
                lineHeight: 0.92,
                letterSpacing: "-0.045em",
                color: C.coralDisplay,
              }}
            >
              Shaaban
            </div>
            <svg
              width="100%"
              height="22"
              viewBox="0 0 300 20"
              preserveAspectRatio="none"
              style={{ position: "absolute", left: 0, bottom: -16 }}
            >
              <path d="M3 14C60 4 140 2 297 9" fill="none" stroke={C.butter} strokeWidth="9" strokeLinecap="round" />
            </svg>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: 34,
              fontFamily: "Fraunces",
              fontSize: 36,
              letterSpacing: "-0.02em",
            }}
          >
            Software Engineer
            <span style={{ fontFamily: "Caveat", fontSize: 46, color: C.purple, margin: "0 12px" }}>&amp;</span>
            <span style={{ backgroundColor: `${C.mint}cc`, padding: "0 10px", borderRadius: 8 }}>Problem Solver</span>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginTop: 26 }}>
            {["React", "Next.js", "TypeScript", "Three.js", "RTL"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: `2.5px solid ${C.ink}`,
                  borderRadius: 999,
                  padding: "7px 18px 9px",
                  fontSize: 22,
                  lineHeight: 1,
                  backgroundColor: C.paper,
                }}
              >
                {t}
              </div>
            ))}
          </div>

          {/* call to action, styled like the hero's "Explore my work" button */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 26 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 26px 14px",
                borderRadius: 999,
                backgroundColor: C.purple,
                color: "#ffffff",
                border: `3px solid ${C.ink}`,
                boxShadow: `5px 5px 0 0 ${C.ink}`,
                fontSize: 26,
                lineHeight: 1,
              }}
            >
              See my work →
            </div>
            <div style={{ display: "flex", fontSize: 24, color: C.inkSoft }}>{domain}</div>
          </div>
        </div>

        {/* portrait arch */}
        <div
          style={{
            position: "absolute",
            right: 82,
            top: 74,
            width: 330,
            height: 412,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            borderTopLeftRadius: 999,
            borderTopRightRadius: 999,
            borderBottomLeftRadius: 40,
            borderBottomRightRadius: 40,
            border: `4px solid ${C.ink}`,
            backgroundColor: C.lavenderSoft,
            backgroundImage: "radial-gradient(circle at 30% 25%, rgba(255,243,201,1), rgba(255,243,201,0) 45%), radial-gradient(circle at 75% 75%, rgba(255,228,239,1), rgba(255,228,239,0) 50%)",
            boxShadow: `9px 9px 0 0 ${C.ink}`,
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 400,
              height: 400,
              borderRadius: 999,
              border: `2.5px dashed ${C.lavender}`,
              top: -40,
            }}
          />
          <div
            style={{
              position: "absolute",
              width: 290,
              height: 290,
              borderRadius: 999,
              border: `2.5px solid ${C.lavender}`,
              top: 15,
            }}
          />
          <img
            src={photo}
            alt=""
            width={196}
            height={196}
            style={{
              position: "absolute",
              top: 62,
              borderRadius: 999,
              border: `4px solid ${C.ink}`,
              boxShadow: `0 0 0 8px ${C.coral}`,
              objectFit: "cover",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 22,
              right: 22,
              display: "flex",
              flexDirection: "column",
              padding: "10px 14px",
              backgroundColor: C.paper,
              border: `2.5px solid ${C.ink}`,
              borderRadius: 14,
              boxShadow: `4px 4px 0 0 ${C.ink}`,
              transform: "rotate(-3deg)",
              fontSize: 17,
              fontFamily: "Instrument Sans",
            }}
          >
            <div style={{ display: "flex", gap: 5, marginBottom: 6 }}>
              {[C.coral, C.butter, C.mint].map((c) => (
                <div key={c} style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: c }} />
              ))}
            </div>
            <div style={{ display: "flex" }}>
              <span style={{ color: C.purple }}>const</span>&nbsp;me = {"{"}
            </div>
            <div style={{ display: "flex" }}>
              &nbsp;&nbsp;loves: <span style={{ color: "#b93f24" }}>&nbsp;&quot;cats, violin&quot;</span>
            </div>
            <div style={{ display: "flex" }}>{"}"}</div>
          </div>
        </div>

        {/* stickers */}
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 46,
            width: 104,
            height: 104,
            borderRadius: 999,
            backgroundColor: C.butter,
            border: `3px solid ${C.ink}`,
            boxShadow: `4px 4px 0 0 ${C.ink}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="44" height="44" viewBox="0 0 24 24">
            <path
              d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 6.9 4.5c2.1 0 3.7 1.2 5.1 3 1.4-1.8 3-3 5.1-3 3.5 0 5.5 3.5 4.2 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z"
              fill={C.coral}
              stroke={C.ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            right: 392,
            top: 150,
            display: "flex",
            padding: "6px 14px",
            borderRadius: 12,
            backgroundColor: C.mint,
            border: `3px solid ${C.ink}`,
            boxShadow: `4px 4px 0 0 ${C.ink}`,
            fontSize: 24,
            transform: "rotate(-8deg)",
          }}
        >
          {"</>"}
        </div>
        <Sparkle size={46} color={C.pink} style={{ position: "absolute", right: 360, bottom: 120 }} />
        <Sparkle size={34} color={C.coral} style={{ position: "absolute", right: 120, bottom: 70 }} />
        <div
          style={{
            position: "absolute",
            right: 160,
            bottom: 48,
            fontFamily: "Caveat",
            fontSize: 30,
            color: C.purple,
            transform: "rotate(-4deg)",
          }}
        >
          cats · violin · aerial silks
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, weight: 600, style: "normal" },
        { name: "Fraunces Italic", data: frauncesItalic, weight: 600, style: "italic" },
        { name: "Instrument Sans", data: instrument, weight: 500, style: "normal" },
        { name: "Caveat", data: caveat, weight: 600, style: "normal" },
      ],
    },
  );
}
