
import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Your existing project colours
        primary: "#F2AC38",
        "on-primary": "#241207",
        "primary-hover": "#DF8F1C",
        secondary: "#241207",
        "on-secondary": "#FDF8F0",
        surface: "#FAF3E8",
        "on-surface": "#241207",
        "surface-card": "#FFFDF9",
        "on-surface-card": "#241207",
        "surface-muted": "#F3E8D6",
        "on-surface-muted": "#6B503E",
        "surface-dark": "#241207",
        "on-surface-dark": "#FDF8F0",
        "surface-dark-elevated": "#3B2110",
        "on-surface-dark-elevated": "#F5E9D6",
        outline: "#E6D7C1",
        "outline-strong": "#C9B08E",
        "accent-gold": "#E0931B",

        // MovieDetails page colour palette
        "amber-gold": "#F5A623",
        "on-amber-gold": "#2C1600",
        "gold-accent": "#D98A1C",
        espresso: "#1E120A",
        "espresso-surface": "#3A2416",
        "on-espresso": "#FFF8F0",
        "on-espresso-muted": "#D8C3B1",
        "beige-card": "#F5E6D3",
        "beige-tab": "#F7DFC2",
        "badge-alert": "#DC2626",
        "on-badge-alert": "#FFFFFF",

        "light-primary": "#864F00",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#A96400",
        "light-on-primary-container": "#FFFBFF",
        "light-secondary": "#785744",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#FDD1B8",
        "light-on-secondary-container": "#795844",
        "light-tertiary": "#006386",
        "light-on-tertiary": "#FFFFFF",
        "light-error": "#BA1A1A",
        "light-on-error": "#FFFFFF",
        "light-background": "#FDF5E6",
        "light-on-background": "#1F1B0F",
        "light-surface": "#FDF5E6",
        "light-surface-dim": "#E3D9C6",
        "light-surface-bright": "#FFF8F0",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#FAF0DC",
        "light-surface-container": "#F5E6D3",
        "light-surface-container-high": "#F1E7D3",
        "light-surface-container-highest": "#EBE2CE",
        "light-on-surface": "#1F1B0F",
        "light-surface-variant": "#F5DFCC",
        "light-on-surface-variant": "#534436",
        "light-outline": "#857464",
        "light-outline-variant": "#D8C3B1",
        "light-inverse-surface": "#353023",
        "light-inverse-on-surface": "#FAF0DC",
        "light-inverse-primary": "#FFB86E",

        "dark-primary": "#FFB86E",
        "dark-on-primary": "#492900",
        "dark-primary-container": "#CB7F23",
        "dark-on-primary-container": "#3D2100",
        "dark-secondary": "#E8BEA6",
        "dark-on-secondary": "#452A1A",
        "dark-secondary-container": "#5E402E",
        "dark-on-secondary-container": "#D6AD95",
        "dark-tertiary": "#7AD0FF",
        "dark-on-tertiary": "#003549",
        "dark-error": "#FFB4AB",
        "dark-on-error": "#690005",
        "dark-background": "#171308",
        "dark-on-background": "#EBE2CE",
        "dark-surface": "#171308",
        "dark-surface-dim": "#171308",
        "dark-surface-bright": "#3E392B",
        "dark-surface-container-lowest": "#110E04",
        "dark-surface-container-low": "#1F1B0F",
        "dark-surface-container": "#241F13",
        "dark-surface-container-high": "#2E2A1D",
        "dark-surface-container-highest": "#393427",
        "dark-on-surface": "#EBE2CE",
        "dark-surface-variant": "#534436",
        "dark-on-surface-variant": "#D8C3B1",
        "dark-outline": "#A08D7D",
        "dark-outline-variant": "#534436",
        "dark-inverse-surface": "#EBE2CE",
        "dark-inverse-on-surface": "#353023",
        "dark-inverse-primary": "#8A5100"
      },

      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        full: "9999px"
      },

      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "40px",
        "page-margin": "32px"
      },

      fontFamily: {
        headline: ['"Plus Jakarta Sans"', "sans-serif"],
        title: ['"Plus Jakarta Sans"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
        display: ['"Alatsi"', "sans-serif"],
        label: ['"Instrument Sans"', "sans-serif"],
        mono: ['"Red Hat Mono"', "monospace"]
      },

      fontSize: {
        "display-lg": ["40px", { lineHeight: "46px", letterSpacing: "-0.5px", fontWeight: "400" }],
        "display-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "400" }],
        "headline-md": ["22px", { lineHeight: "28px", fontWeight: "400" }],
        "title-md": ["16px", { lineHeight: "22px", fontWeight: "600" }],
        "body-md": ["14px", { lineHeight: "22px" }],
        "body-sm": ["13px", { lineHeight: "18px" }],
        "label-lg": ["14px", { lineHeight: "20px", fontWeight: "600" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
        "mono-sm": ["13px", { lineHeight: "18px", fontWeight: "500" }]
      },

      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "250ms"
      },

      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)"
      }
    }
  },
  plugins: [forms]
};
