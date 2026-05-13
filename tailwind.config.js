export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",

        text: "rgb(var(--text) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",

        primary: "rgb(var(--primary) / <alpha-value>)",
        "primary-dark": "var(--primary-dark)",
        blue: "rgb(var(--blue) / <alpha-value>)",
        success: "rgb(var(--green) / <alpha-value>)",
        warning: "rgb(var(--yellow) / <alpha-value>)",
        danger: "rgb(var(--red) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};
