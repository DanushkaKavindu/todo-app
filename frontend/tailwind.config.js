/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      colors: {
        ink: "#1c1c28",
        mist: "#f4f2fb",
        lilac: "#c9b6f0",
        blush: "#f3c9dd",
        skyblue: "#bcd9f7",
        mint: "#9fe3d0",
        coral: "#ef6f6f"
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(120, 90, 200, 0.25)",
        card: "0 8px 30px -10px rgba(90, 60, 160, 0.18)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
};
