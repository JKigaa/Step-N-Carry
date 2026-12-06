/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
      },
      colors: {
        navy: {
          DEFAULT: 'hsl(var(--navy))',
          50: '#f4f7fa',
          100: '#e4ebf2',
          200: '#c3d3e2',
          300: '#94b1ca',
          400: '#5f88ac',
          500: '#3e6a92',
          600: '#2d5377',
          700: '#254361',
          800: '#1c3850',
          900: '#163047',
          950: '#102A43',
        },
        teal: {
          DEFAULT: '#0F9D8A',
          50: '#effaf7',
          100: '#d7f2ec',
          200: '#b1e5db',
          300: '#7dd2c4',
          400: '#4ab6a7',
          500: '#2b9f8f',
          600: '#0F9D8A',
          700: '#0e7c6e',
          800: '#0f6359',
          900: '#0e514a',
          950: '#06312d',
        },
        gold: {
          DEFAULT: '#F4B942',
          50: '#fffaeb',
          100: '#fef1c7',
          200: '#fde28a',
          300: '#fccd4d',
          400: '#F4B942',
          500: '#ef9d18',
          600: '#d3760e',
          700: '#af560d',
          800: '#8e4311',
          900: '#753812',
          950: '#441b06',
        },
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
