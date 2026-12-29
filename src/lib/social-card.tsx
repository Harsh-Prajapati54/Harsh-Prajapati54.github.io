import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const socialCardSize = { width: 1200, height: 630 };

const CONCRETE = "#E7E8E6";
const GRAPHITE = "#23282C";
const ORANGE = "#A83E00";
const TEXT_2 = "#5A5E60";

const font = (file: string) =>
  readFile(join(process.cwd(), "src/assets", file));

/** The social preview: the attention mask from the logo beside the headline. */
export async function renderSocialCard() {
  const [regular, semibold] = await Promise.all([
    font("archivo-regular.ttf"),
    font("archivo-semibold-expanded.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          backgroundColor: CONCRETE,
          color: GRAPHITE,
          fontFamily: "Archivo",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 680 }}>
          <div style={{ fontSize: 60, fontWeight: 600, lineHeight: 1.12 }}>
            {portfolio.hero.heading}
          </div>
          <div style={{ marginTop: 40, fontSize: 32, color: TEXT_2 }}>
            {portfolio.name}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[0, 1, 2].map((row) => (
            <div key={row} style={{ display: "flex", gap: 16 }}>
              {[0, 1, 2].map((column) => (
                <div
                  key={column}
                  style={{
                    width: 88,
                    height: 88,
                    ...(column <= row
                      ? { backgroundColor: ORANGE }
                      : { border: `3px solid ${TEXT_2}` }),
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...socialCardSize,
      fonts: [
        { name: "Archivo", data: regular, weight: 400 },
        { name: "Archivo", data: semibold, weight: 600 },
      ],
    },
  );
}
