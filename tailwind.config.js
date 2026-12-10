/** @type {import('tailwindcss').Config} */
// Every colour, face, size and duration here points at a token in
// app/_styles/tokens.css (Hallmark · Atelier). No literal values.
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--color-paper)",
        "paper-2": "var(--color-paper-2)",
        "paper-3": "var(--color-paper-3)",
        ink: "var(--color-ink)",
        "ink-2": "var(--color-ink-2)",
        muted: "var(--color-muted)",
        rule: "var(--color-rule)",
        accent: "var(--color-accent)",
        "accent-ink": "var(--color-accent-ink)",
        focus: "var(--color-focus)",
        card: "var(--color-card)",
        "card-edge": "var(--color-card-edge)",
        pencil: "var(--color-pencil)",
        error: "var(--color-error)",
        success: "var(--color-success)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      fontSize: {
        xs: ["var(--text-xs)", { lineHeight: "1.5" }],
        sm: ["var(--text-sm)", { lineHeight: "1.5" }],
        md: ["var(--text-md)", { lineHeight: "1.6" }],
        lg: ["var(--text-lg)", { lineHeight: "1.4" }],
        xl: ["var(--text-xl)", { lineHeight: "1.3" }],
        "2xl": ["var(--text-2xl)", { lineHeight: "1.2" }],
        "3xl": ["var(--text-3xl)", { lineHeight: "1.15" }],
        title: ["var(--text-title)", { lineHeight: "1.2" }],
        lead: ["var(--text-lead)", { lineHeight: "1.45" }],
        section: ["var(--text-section)", { lineHeight: "1.05" }],
        "display-s": ["var(--text-display-s)", { lineHeight: "1.05" }],
        display: ["var(--text-display)", { lineHeight: "1.02" }],
      },
      spacing: {
        "3xs": "var(--space-3xs)",
        "2xs": "var(--space-2xs)",
        xs: "var(--space-xs)",
        sm: "var(--space-sm)",
        md: "var(--space-md)",
        lg: "var(--space-lg)",
        xl: "var(--space-xl)",
        "2xl": "var(--space-2xl)",
        "3xl": "var(--space-3xl)",
        "4xl": "var(--space-4xl)",
        gutter: "var(--gutter)",
        cols: "var(--gap-columns)",
        section: "var(--section-gap)",
        "section-s": "var(--section-gap-s)",
      },
      maxWidth: {
        container: "var(--container)",
      },
      borderRadius: {
        control: "var(--radius-pill)",
        stock: "var(--radius-stock)",
        bubble: "var(--radius-bubble)",
        photo: "var(--radius-photo)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
      },
      transitionDuration: {
        micro: "var(--dur-micro)",
        short: "var(--dur-short)",
        long: "var(--dur-long)",
      },
      zIndex: {
        sticky: "var(--z-sticky-nav)",
        toast: "var(--z-toast)",
      },
    },
  },
  plugins: [],
};
