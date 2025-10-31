/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Vazirmatn"', "ui-sans-serif", "system-ui"],
            },
        },
    },
    plugins: [],
    darkMode: 'class',
    corePlugins: {
        preflight: true, 
    },
    direction: 'rtl',
};