import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const SOCIAL_CARD_ALT = `${portfolioData.profile.name} — AI/ML Engineer & Deep Learning Researcher`;

export const SOCIAL_CARD_SIZE = {
  width: 1200,
  height: 630,
};

export const SOCIAL_CARD_CONTENT_TYPE = "image/png";

// The site palette: Night Lab, Frost, Signal Amber. Tints are Frost by opacity.
const BG = "#0B1B2B";
const INK = "#E9EEF2";
const ACCENT = "#FFB020";
const ink = (alpha: number) => `rgba(233, 238, 242, ${alpha})`;

/**
 * Renders the 1200x630 social preview card in the site palette: Night Lab
 * background, Frost text and lines, Signal Amber only on the measured figure.
 */
export interface SocialCardOptions {
  title?: string;
  subtitle?: string;
  kicker?: string;
}

export function renderSocialCardImage(options: SocialCardOptions = {}) {
  const keyStats = [
    { value: "0.851", label: "NIH Macro AUROC" },
    { value: "112,120", label: "Clinical X-Rays" },
    { value: "0.760", label: "STS Spearman" },
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BG,
          color: INK,
          padding: "56px 64px",
          border: `1px solid ${ink(0.14)}`,
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Monogram & Domain Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "10px",
                border: `1px solid ${ink(0.28)}`,
                backgroundColor: ink(0.04),
                color: INK,
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              {portfolioData.profile.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "22px", fontWeight: 600, color: INK }}>
                {portfolioData.profile.name}
              </span>
              <span
                style={{
                  fontSize: "15px",
                  color: ink(0.7),
                }}
              >
                {portfolioData.profile.eyebrowBadge}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              borderRadius: "999px",
              border: `1px solid ${ink(0.2)}`,
              backgroundColor: ink(0.05),
              fontSize: "14px",
              color: ink(0.85),
            }}
          >
            {options.kicker ?? "First-Principles PyTorch Systems"}
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "4px",
              borderRadius: "2px",
              backgroundColor: ink(0.28),
            }}
          />
          <div
            style={{
              fontSize: "54px",
              lineHeight: 1.12,
              fontWeight: 600,
              color: INK,
            }}
          >
            {options.title ??
              `${portfolioData.profile.heroHeadlineLead} ${portfolioData.profile.heroHeadlineEmphasis}`}
          </div>
          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.45,
              color: ink(0.74),
            }}
          >
            {options.subtitle ??
              "Custom GPT pretraining pipelines, multi-label clinical vision, and hybrid RAG architectures engineered from scratch."}
          </div>
        </div>

        {/* Bottom Metric Strip */}
        <div
          style={{
            display: "flex",
            borderRadius: "14px",
            border: `1px solid ${ink(0.16)}`,
            backgroundColor: ink(0.035),
          }}
        >
          {keyStats.map((stat, idx) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                padding: "20px 26px",
                borderLeft:
                  idx > 0 ? `1px solid ${ink(0.14)}` : "none",
              }}
            >
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: idx === 0 ? ACCENT : INK,
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  marginTop: "6px",
                  fontSize: "14px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  color: ink(0.74),
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...SOCIAL_CARD_SIZE,
    }
  );
}
