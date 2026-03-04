/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#714B67',
                    hover: '#5A3A52',
                },
                secondary: {
                    DEFAULT: '#F9F5F8',
                },
                background: {
                    light: '#FFFFFF',
                    dark: '#101922',
                },
                surface: {
                    light: '#FFFFFF',
                    dark: '#1E293B',
                }
            },
            fontFamily: {
                display: ["Manrope", "sans-serif"]
            },
        },
    },
    plugins: [],
}
