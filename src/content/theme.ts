/*
  Palette for places CSS variables can't reach (OG images, the web manifest,
  the browser theme-color). The live site reads src/app/globals.css.
  Red is the default (was wine until 2026-12-02); deep blue is the backup theme.
  Keep these hex values in sync with the :root tokens in globals.css.
*/
export const theme = {
  bg: "#F2EDE4",
  ink: "#1A1A1A",
  inkSoft: "#595955",
  accent: "#C8102E",
  gold: "#B8975A",
};
