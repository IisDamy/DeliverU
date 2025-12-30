/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FE8C00",
        green: {
          100: "#087f7bff"
        },
        white: {
          DEFAULT: "#ffffff",
          100: "#fafafa",
          200: "#FE8C00",
        },
        gray: {
          100: "#878787",
          200: "#878787",
        },
        dark: {
          100: "#181C2E",
        },
        error: "#F14141",
        success: "#2F9B65",
      },
      fontFamily: {
      'Poppins-Bold': ['Poppins-Bold', 'sans-serif'],
      'Poppins-Regular': ['Poppins-Regular', 'sans-serif'],
      'Poppins-Medium': ['Poppins-Medium', 'sans-serif'],
      'Poppins-SemiBold': ['Poppins-SemiBold', 'sans-serif'],
      'Poppins-Light': ['Poppins-Light', 'sans-serif'],
      'Poppins-ExtraLight': ['Poppins-ExtraLight', 'sans-serif'],
      'Poppins-ExtraBold': ['Poppins-ExtraBold', 'sans-serif'],
      'Poppins-Thin': ['Poppins-Thin', 'sans-serif'],
      'Poppins-Black': ['Poppins-Black', 'sans-serif'],
      
      },
    },
  },
  plugins: [],
};
