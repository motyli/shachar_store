module.exports = {
  content: ["./dist/**/*.{html,js}"],
  theme: {
    screens: {
      xs: "400px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    container: {
      screens: {
        sm: "100%",
        md: "100%",
        lg: "1024px",
        xl: "1280px",
        /* '2xl': "1536px", */
      },
    },
    extend: {
      animation: {
        heartscale: "heart-beat 0.5s alternate forwards",
        loader: "loader 1.3s infinite ease-in-out",
      },
      colors: {
        primary: {
          50: "#ebfdff",
          100: "#cef8ff",
          200: "#a2efff",
          300: "#63e1fd",
          400: "#1cc9f4",
          500: "#00addb",
          600: "#0388b7",
          700: "#0a6d94",
          800: "#125878",
          900: "#144a65",
          950: "#063046",
        },
      },
      boxShadow: {
        "custom-2":
          "0.125rem 0.1rem 0.15rem rgb(40 36 89 / 20%), 0.25rem 0.25rem 0.4rem rgb(40 36 89 / 15%)",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      keyframes: {
        "heart-beat": {
          "0%, 100%": { transform: "scale(1, 1)" },
          "50%": { transform: "scale(1.3, 1.3)" },
        },
        loader: {
          "0%, 100%": { transform: "translateX(-20%)" },
          "50%": { transform: "translateX(120%)" },
        },
      },
    },
  },
  variants: {},
  plugins: [
    require("@tailwindcss/forms"),
    require("tailwind-scrollbar")({ nocompatible: true }),
  ],
};
