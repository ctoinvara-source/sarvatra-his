import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
        "orange-isro": "oklch(var(--orange-isro) / <alpha-value>)",
        "space-blue": "oklch(var(--space-blue) / <alpha-value>)",
        "saffron": "oklch(var(--saffron) / <alpha-value>)",
        "saffron-dark": "oklch(var(--saffron-dark) / <alpha-value>)",
        "green-india": "oklch(var(--green-india) / <alpha-value>)",
        "white-data": "oklch(var(--white-data) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        elevated: "0 0 20px rgba(0, 212, 255, 0.1), 0 4px 12px rgba(0,0,0,0.3)",
        alert: "0 0 30px rgba(255, 51, 51, 0.2), 0 4px 12px rgba(0,0,0,0.3)",
        "orange-glow": "0 0 25px rgba(255, 107, 0, 0.4), 0 4px 12px rgba(0,0,0,0.5)",
        "orange-glow-sm": "0 0 15px rgba(255, 107, 0, 0.3), inset 0 0 10px rgba(255, 107, 0, 0.1)",
        "saffron-glow": "0 0 30px rgba(255, 153, 51, 0.5), inset 0 0 15px rgba(255, 153, 51, 0.2)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-alert": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "pulse-jarvis-border": {
          "0%, 100%": {
            borderColor: "oklch(var(--saffron))",
            boxShadow: "0 0 20px rgba(255, 153, 51, 0.3), inset 0 0 10px rgba(255, 153, 51, 0.1)",
          },
          "50%": {
            borderColor: "oklch(var(--saffron) / 0.5)",
            boxShadow: "0 0 30px rgba(255, 153, 51, 0.5), inset 0 0 15px rgba(255, 153, 51, 0.2)",
          },
        },
        "glow-pulse": {
          "0%, 100%": {
            filter: "drop-shadow(0 0 20px oklch(var(--saffron) / 0.6)) drop-shadow(0 0 40px oklch(var(--green-india) / 0.3))",
          },
          "50%": {
            filter: "drop-shadow(0 0 30px oklch(var(--saffron) / 0.8)) drop-shadow(0 0 60px oklch(var(--green-india) / 0.5))",
          },
        },
        "rocket-ascend": {
          "0%": {
            transform: "translateY(100vh) scaleY(1)",
            opacity: "0",
          },
          "10%": {
            opacity: "1",
          },
          "90%": {
            opacity: "1",
          },
          "100%": {
            transform: "translateY(-100vh) scaleY(0.8)",
            opacity: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-alert": "pulse-alert 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scan-line": "scan-line 3s linear infinite",
        "pulse-jarvis-border": "pulse-jarvis-border 2s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "rocket-ascend": "rocket-ascend 4s ease-in-out forwards",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
