/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
        extend: {
                borderRadius: {
                        lg: 'var(--radius)',
                        md: 'calc(var(--radius) - 2px)',
                        sm: 'calc(var(--radius) - 4px)'
                },
                colors: {
                        background: 'hsl(var(--background))',
                        foreground: 'hsl(var(--foreground))',
                        card: {
                                DEFAULT: 'hsl(var(--card))',
                                foreground: 'hsl(var(--card-foreground))'
                        },
                        popover: {
                                DEFAULT: 'hsl(var(--popover))',
                                foreground: 'hsl(var(--popover-foreground))'
                        },
                        primary: {
                                DEFAULT: 'hsl(var(--primary))',
                                foreground: 'hsl(var(--primary-foreground))'
                        },
                        secondary: {
                                DEFAULT: 'hsl(var(--secondary))',
                                foreground: 'hsl(var(--secondary-foreground))'
                        },
                        muted: {
                                DEFAULT: 'hsl(var(--muted))',
                                foreground: 'hsl(var(--muted-foreground))'
                        },
                        accent: {
                                DEFAULT: 'hsl(var(--accent))',
                                foreground: 'hsl(var(--accent-foreground))'
                        },
                        success: {
                                DEFAULT: 'hsl(var(--success))',
                                foreground: 'hsl(var(--success-foreground))'
                        },
                        warning: {
                                DEFAULT: 'hsl(var(--warning))',
                                foreground: 'hsl(var(--warning-foreground))'
                        },
                        destructive: {
                                DEFAULT: 'hsl(var(--destructive))',
                                foreground: 'hsl(var(--destructive-foreground))'
                        },
                        border: 'hsl(var(--border))',
                        input: 'hsl(var(--input))',
                        ring: 'hsl(var(--ring))'
                },
                backgroundImage: {
                        'gradient-playful': 'var(--gradient-playful)',
                        'gradient-cool': 'var(--gradient-cool)',
                        'gradient-sky': 'var(--gradient-sky)'
                },
                boxShadow: {
                        'soft': 'var(--shadow-soft)',
                        'glow': 'var(--shadow-glow)',
                        'blue-glow': 'var(--shadow-blue-glow)'
                },
                transitionTimingFunction: {
                        'bounce': 'var(--transition-bounce)',
                        'smooth': 'var(--transition-smooth)'
                },
                keyframes: {
                        'accordion-down': {
                                from: { height: '0' },
                                to: { height: 'var(--radix-accordion-content-height)' }
                        },
                        'accordion-up': {
                                from: { height: 'var(--radix-accordion-content-height)' },
                                to: { height: '0' }
                        },
                        'bounce-in': {
                                '0%': { transform: 'scale(0.8)', opacity: '0' },
                                '50%': { transform: 'scale(1.05)' },
                                '100%': { transform: 'scale(1)', opacity: '1' }
                        },
                        'slide-up': {
                                '0%': { transform: 'translateY(20px)', opacity: '0' },
                                '100%': { transform: 'translateY(0)', opacity: '1' }
                        },
                        'wiggle': {
                                '0%, 100%': { transform: 'rotate(-3deg)' },
                                '50%': { transform: 'rotate(3deg)' }
                        },
                        'pulse-glow': {
                                '0%, 100%': { boxShadow: '0 0 20px hsl(45 100% 51% / 0.3)' },
                                '50%': { boxShadow: '0 0 40px hsl(45 100% 51% / 0.6)' }
                        },
                        'drive': {
                                '0%': { transform: 'translateX(0) translateY(0)' },
                                '25%': { transform: 'translateX(0) translateY(-2px)' },
                                '75%': { transform: 'translateX(0) translateY(2px)' },
                                '100%': { transform: 'translateX(0) translateY(0)' }
                        }
                },
                animation: {
                        'accordion-down': 'accordion-down 0.2s ease-out',
                        'accordion-up': 'accordion-up 0.2s ease-out',
                        'bounce-in': 'bounce-in 0.5s ease-out',
                        'slide-up': 'slide-up 0.4s ease-out',
                        'wiggle': 'wiggle 0.5s ease-in-out',
                        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
                        'drive': 'drive 0.3s ease-in-out infinite'
                }
        }
  },
  plugins: [require("tailwindcss-animate")],
};
