import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Noah's Phonics Ark — Literacia em inglês para crianças bilíngues brasileiras";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#1B2A4E",
          color: "#FBF8F1",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#9DB39D",
          }}
        >
          Noah's Phonics Ark · Literacia britânica
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              maxWidth: 1000,
            }}
          >
            Seu filho fala inglês mas trava na leitura?
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "rgba(251,248,241,0.78)",
              maxWidth: 880,
              fontFamily: "sans-serif",
            }}
          >
            Systematic Synthetic Phonics britânica. Stephen McCormack · PGCE Cardiff Met · QTS UK.
            Aula experimental por R$35.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 20,
            color: "rgba(251,248,241,0.6)",
          }}
        >
          <div>noahsphonicsark.com</div>
          <div style={{ display: "flex", gap: 24 }}>
            <span>Online · Zoom</span>
            <span>1 a 6 alunos</span>
            <span>R$35</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
