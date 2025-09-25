/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./app/**/*.{js,jsx}", "./src/**/*.{js,jsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Core luxury colors
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        
        // Luxury palette
        "luxury-black": "hsl(var(--luxury-black))",
        "luxury-white": "hsl(var(--luxury-white))",
        "luxury-cream": "hsl(var(--luxury-cream))",
        "luxury-gold": "hsl(var(--luxury-gold))",
        "luxury-rose": "hsl(var(--luxury-rose))",
        "luxury-gray": "hsl(var(--luxury-gray))",
        "luxury-dark-gray": "hsl(var(--luxury-dark-gray))",
        
        // Surface colors
        "surface-primary": "hsl(var(--surface-primary))",
        "surface-secondary": "hsl(var(--surface-secondary))",
        "surface-elevated": "hsl(var(--surface-elevated))",
        
        // Text colors  
        "text-primary": "hsl(var(--text-primary))",
        "text-secondary": "hsl(var(--text-secondary))",
        "text-muted": "hsl(var(--text-muted))",
        "text-inverse": "hsl(var(--text-inverse))",
        
        // Brand colors
        "brand-primary": "hsl(var(--brand-primary))",
        "brand-accent": "hsl(var(--brand-accent))",
        "brand-rose": "hsl(var(--brand-rose))",
        
        // Status colors
        success: "hsl(var(--success))",
        error: "hsl(var(--error))",
        warning: "hsl(var(--warning))",
        
        // Interactive colors
        "button-primary-bg": "hsl(var(--button-primary-bg))",
        "button-primary-text": "hsl(var(--button-primary-text))",
        "button-secondary-bg": "hsl(var(--button-secondary-bg))",
        "button-secondary-text": "hsl(var(--button-secondary-text))",
        "button-accent-bg": "hsl(var(--button-accent-bg))",
        "button-accent-text": "hsl(var(--button-accent-text))",
        
        // Borders
        "border-light": "hsl(var(--border-light))",
        "border-medium": "hsl(var(--border-medium))",
        "border-strong": "hsl(var(--border-strong))",
      },
      backgroundImage: {
        "gradient-luxury": "var(--gradient-luxury)",
        "gradient-gold": "var(--gradient-gold)",
        "gradient-rose": "var(--gradient-rose)",
      },
      boxShadow: {
        "luxury-soft": "var(--shadow-luxury-soft)",
        "luxury-medium": "var(--shadow-luxury-medium)",
        "luxury-strong": "var(--shadow-luxury-strong)",
        "luxury-gold": "var(--shadow-gold)",
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};