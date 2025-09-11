/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {

        mainBg: "#161b20",
        secondaryBg: "#ffffff",
        myPrimary: "#1afaa7",
        myAccent: "#2a2e31"
      }

    },
  },
  plugins: [],
}
