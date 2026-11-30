import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                paper: {
                    DEFAULT: '#F6F3EC',
                    deep: '#ECE6D8',
                },
                ink: {
                    DEFAULT: '#14201A',
                    soft: '#4A564F',
                    night: '#0F2A1D',
                },
                brand: {
                    DEFAULT: '#0B6B3A',
                    deep: '#08502B',
                },
                sun: '#E8711C',
                // Aliases legados, usados pelas variáveis antigas
                primary: '#0B6B3A',
                'primary-dark': '#08502B',
            },
            fontFamily: {
                sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
                display: ['"Fraunces Variable"', 'Georgia', 'serif'],
            },
            maxWidth: {
                site: '1320px',
            },
            transitionTimingFunction: {
                out: 'cubic-bezier(0.23, 1, 0.32, 1)',
                'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
                drawer: 'cubic-bezier(0.32, 0.72, 0, 1)',
            },
            typography: ({ theme }) => ({
                DEFAULT: {
                    css: {
                        '--tw-prose-body': theme('colors.ink.soft'),
                        '--tw-prose-headings': theme('colors.ink.DEFAULT'),
                        '--tw-prose-links': theme('colors.brand.DEFAULT'),
                        '--tw-prose-bold': theme('colors.ink.DEFAULT'),
                        '--tw-prose-quotes': theme('colors.ink.DEFAULT'),
                        '--tw-prose-quote-borders': theme('colors.sun'),
                        '--tw-prose-bullets': theme('colors.brand.DEFAULT'),
                        '--tw-prose-counters': theme('colors.brand.DEFAULT'),
                        '--tw-prose-hr': 'rgb(20 32 26 / 0.15)',
                        'h1, h2, h3, h4': {
                            fontFamily: theme('fontFamily.display').join(','),
                            fontWeight: '500',
                            letterSpacing: '-0.02em',
                        },
                        a: {
                            textUnderlineOffset: '3px',
                            textDecorationThickness: '1px',
                        },
                    },
                },
            }),
        },
    },
    plugins: [typography],
};
