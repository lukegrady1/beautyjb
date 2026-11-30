import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { theme } from "@/content/theme";

/*
  Shared Open Graph card: the Beauty by JB logo centred on the site beige.
  og-logo.png is a PNG copy of public/images/beauty-by-jb-logo.webp (the OG
  renderer can't decode WebP). Rendered at build time (static export).
*/
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function ogImage() {
  const logo = await readFile(join(process.cwd(), "src/lib/og-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: theme.bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src} width={893} height={264} />
      </div>
    ),
    ogSize,
  );
}
