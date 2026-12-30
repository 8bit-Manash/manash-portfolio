export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        bebas: ["Oxanium", "sans-serif"], // every font-bebas heading now uses Oxanium
        mono: ["JetBrains Mono", "monospace"],
        grotesk: ["Space Grotesk", "sans-serif"],
      },
      colors: {
        neon: "#22E4FF",
        volt: "#8B5CF6",
        flare: "#FF3DCB",
        void: "#05060E",
      },
    },
  },
  plugins: [],
};
