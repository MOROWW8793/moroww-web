import type { Config } from "tailwindcss";

// Kleuren lezen CSS-variabelen (app/globals.css), zodat een thema ze kan
// overschrijven (app/thema-v1.css). Standaardwaarden = de huidige huisstijl.
//
// Design tokens — één bron van waarheid voor kleuren, typografie en ruimte.
// Nieuwe waarden gaan hier binnen, niet als losse hex verspreid over de code.
//
// De namen volgen bouwspec-visuele-herziening.md sectie 2. De legacy-namen
// (moroww-black/brown/blue-gray/ardennes/coast/white/text) blijven staan
// tot alle callsites gemigreerd zijn — dan verdwijnen ze in één opruimcommit.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Spec-tokens (bouwspec sectie 2.1) ────────────────────────────────
        "moroww-dark":      "rgb(var(--mw-dark) / <alpha-value>)",   // tekst, gastenoverlay
        "moroww-blush":     "rgb(var(--mw-blush) / <alpha-value>)",   // gastenoppervlak
        "moroww-orange":    "rgb(var(--mw-orange) / <alpha-value>)",   // actie, uitsluitend
        "moroww-label":     "rgb(var(--mw-label) / <alpha-value>)",   // auditlijn, keurmerk (lijnen en vlakken)
        "moroww-label-tekst": "rgb(var(--mw-label-tekst) / <alpha-value>)",  // zelfde tint, donker genoeg voor kleine tekst
        "moroww-shore":     "#829B9B",   // uitsluitend the shore
        "moroww-fields":    "#CBD085",   // uitsluitend the fields
        "moroww-paper":     "rgb(var(--mw-paper) / <alpha-value>)",   // eigenaarsoppervlak, koeler dan blush
        "moroww-ink-2":     "rgb(var(--mw-ink-2) / <alpha-value>)",   // secundaire tekst, bijschriften
        "moroww-rule":      "rgb(var(--mw-rule) / <alpha-value>)",   // neutrale scheidingslijn
        "moroww-coast":     "rgb(var(--mw-coast) / <alpha-value>)",   // illustratief accent — nooit tekst, nooit actie

        // ── Legacy — te migreren naar spec-tokens ───────────────────────────
        "moroww-white":     "rgb(var(--mw-white) / <alpha-value>)",
        "moroww-black":     "rgb(var(--mw-dark) / <alpha-value>)",
        "moroww-brown":     "rgb(var(--mw-label) / <alpha-value>)",
        "moroww-ardennes":  "#CBD085",
        "moroww-blue-gray": "#829B9B",
        "moroww-text":      "var(--color-text)",
      },
      fontFamily: {
        sans: ["OverusedGrotesk", "Inter", "sans-serif"],
      },
      // Font-tokens — bouwspec sectie 2.2. Elk paar is [size, options]. Gewicht,
      // lineHeight en letterSpacing zitten in het token zodat classes als
      // `font-semibold` of extra `leading-*` niet nodig zijn.
      fontSize: {
        display:   ["clamp(3.5rem, 9vw, 8rem)",     { lineHeight: "0.92", letterSpacing: "-0.035em", fontWeight: "600" }],
        h2:        ["clamp(1.75rem, 3vw, 2.75rem)", { lineHeight: "1.1",  letterSpacing: "-0.02em",  fontWeight: "600" }],
        h3:        ["1.25rem",                       { lineHeight: "1.3",  letterSpacing: "-0.01em",  fontWeight: "600" }],
        body:      ["1.0625rem",                     { lineHeight: "1.65", letterSpacing: "0"                          }],
        "body-lg": ["1.25rem",                       { lineHeight: "1.55", letterSpacing: "0"                          }],
        audit:     ["0.8125rem",                     { lineHeight: "1.35", letterSpacing: "0",        fontWeight: "500" }],
      },
      // Ritme — bouwspec sectie 2.3. Onder aparte prefix `mw` zodat Tailwinds
      // default spacing (p-4, m-8, gap-6) niet doorbroken wordt.
      spacing: {
        "mw-2":  "0.5rem",
        "mw-3":  "0.75rem",
        "mw-4":  "1.25rem",
        "mw-5":  "2rem",
        "mw-6":  "3rem",
        "mw-8":  "5rem",
        "mw-10": "8rem",
        "mw-12": "12rem",
      },
      maxWidth: {
        // Regelbreedtes uit bouwspec sectie 2.2.
        "mw-gast":     "52ch",
        "mw-eigenaar": "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
