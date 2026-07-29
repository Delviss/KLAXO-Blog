/**
 * Tailwind config for the Klaxo Travel Tips blog.
 *
 * This replaces the per-page `cdn.tailwindcss.com` runtime compiler (a ~400KB
 * script that recompiled CSS in the browser on every DOM mutation — a major
 * source of scroll/interaction jank). The tokens below are the exact union of
 * the inline `tailwind.config` blocks that used to live in each page's <head>.
 *
 * Build:  npm run build:css   ->   assets/tailwind.css
 */
module.exports = {
  darkMode: "class",
  content: [
    "./*.html",
    "./_layouts/*.html",
    "./_posts/*.md",
    "./admin/**/*.html",
    "./js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        "primary-container": "#ff8c00",
        "on-surface-variant": "#564334",
        outline: "#897362",
        surface: "#fff8f5",
        "surface-container-low": "#fff1e9",
        "outline-variant": "#ddc1ae",
        "on-primary": "#ffffff",
        "surface-container-lowest": "#ffffff",
        background: "#fff8f5",
        "on-surface": "#241912",
        primary: "#904d00",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        "container-max": "1280px",
        unit: "8px",
        "margin-edge": "32px",
        gutter: "24px",
        "element-gap": "24px",
        "section-gap": "120px",
      },
      fontFamily: {
        "label-bold": ["Plus Jakarta Sans"],
        "body-lg": ["Plus Jakarta Sans"],
        "body-md": ["Plus Jakarta Sans"],
        "headline-lg": ["Space Grotesk"],
        "display-xl": ["Space Grotesk"],
        "headline-md": ["Space Grotesk"],
      },
      fontSize: {
        "label-bold": ["14px", { lineHeight: "1.0", letterSpacing: "0.05em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.7", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "headline-lg": ["40px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "700" }],
        "display-xl": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-md": ["28px", { lineHeight: "1.3", fontWeight: "600" }],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
};
