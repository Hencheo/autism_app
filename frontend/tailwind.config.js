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
                    light: '#64748B', // Slate 500
                    DEFAULT: '#475569', // Slate 600
                    dark: '#334155', // Slate 700
                },
                accent: {
                    DEFAULT: '#84A98C', // Sage Green (Sensory Friendly)
                    hover: '#6B8E73',
                },
                background: '#F8F9FA', // Warm Off-White
                surface: '#FFFFFF',
                text: {
                    DEFAULT: '#334155', // Slate 700
                    muted: '#64748B',   // Slate 500
                },
                alert: '#E07A5F', // Muted Coral
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
            }
        },
    },
    plugins: [],
}
