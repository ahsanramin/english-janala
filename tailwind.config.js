/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#422AD5',
                secondary: '#10B981',
                dark: '#1E1E1E',
                light: '#F8F9FA',
                accent: '#FF6B35'
            },
            fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
                inter: ['Inter', 'sans-serif']
            },
        },
    },
    plugins: [],
}