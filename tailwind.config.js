import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],
    theme: {
        extend: {
            fontFamily: {
                display: ['Syne', ...defaultTheme.fontFamily.sans],
                sans: ['DM Sans', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                origin: {
                    skyTop: '#6D4AFF',
                    skyBottom: '#4A7BFF',
                    shallow: '#1FB5C9',
                    mid: '#2A8FD6',
                    deep: '#3B2FA8',
                    abyss: '#1E1B6B',
                    pink: '#F0508C',
                    pinkHover: '#FF639D',
                },
            },
            boxShadow: {
                'phone-active': '0 30px 65px -12px rgba(10, 8, 45, 0.78), 0 0 35px rgba(42, 143, 214, 0.25)',
                'phone-side': '0 18px 40px -12px rgba(10, 8, 45, 0.55)',
                'pink-glow': '0 10px 28px -4px rgba(240, 80, 140, 0.6)',
            },
        },
    },
    plugins: [],
};