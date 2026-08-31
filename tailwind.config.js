/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Galderma + Cetaphil brand system
        paper:    "#F3F6FA",   // cool clinical off-white
        card:     "#FFFFFF",
        ink:      "#0B2A5B",   // Galderma deep blue (primary text / brand)
        ink2:     "#33507B",
        muted:    "#6E82A0",
        line:     "#E1E8F1",
        blue:     "#004987",   // Cetaphil Congress Blue (primary accent)
        blue2:    "#1E77C8",   // brighter Cetaphil blue (charts)
        bluesoft: "#E8F0F8",
        teal:     "#00A6B7",   // Galderma turquoise (secondary accent)
        tealsoft: "#E0F4F6",
        green:    "#5E8C1E",   // Cetaphil green (readable)
        greenfill:"#A0CC3A",   // Cetaphil swirl green (fills)
        greensoft:"#EEF5E0",
        gold:     "#C8922B",   // Cetaphil Sun / Biluma gold
        goldsoft: "#F7EFDD",
        red:      "#C6413B",
        redsoft:  "#F8E9E8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,42,91,0.04), 0 1px 3px rgba(11,42,91,0.03)",
        lift: "0 6px 24px rgba(11,42,91,0.08)",
      },
      borderRadius: { xl2: "14px" },
    },
  },
  plugins: [],
};
