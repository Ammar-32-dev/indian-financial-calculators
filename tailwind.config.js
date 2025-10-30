/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				// Swiss Design Color System (95% Achromatic + 5% Accent)
				black: '#000000',
				charcoal: '#333333',
				'gray-dark': '#666666',
				'gray-medium': '#999999',
				'gray-light': '#CCCCCC',
				'gray-xlight': '#E5E5E5',
				surface: '#F5F5F5',
				white: '#FFFFFF',
				// Accent Colors
				accent: {
					primary: '#003366',
					'dark': '#002244',
				},
				// Semantic Colors
				success: '#006633',
				error: '#CC0000',
				info: '#003366',
				// Legacy shadcn colors for compatibility
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: '#003366',
					foreground: '#FFFFFF',
				},
				secondary: {
					DEFAULT: '#F5F5F5',
					foreground: '#000000',
				},
				muted: {
					DEFAULT: '#F5F5F5',
					foreground: '#666666',
				},
				card: {
					DEFAULT: '#FFFFFF',
					foreground: '#333333',
				},
				destructive: {
					DEFAULT: '#CC0000',
					foreground: '#FFFFFF',
				},
				popover: {
					DEFAULT: '#FFFFFF',
					foreground: '#333333',
				},
			},
			// Swiss Design Typography
			fontFamily: {
				primary: ['Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
				mono: ['Monaco', 'Courier New', 'monospace'],
			},
			// Swiss Design Spacing (8pt Grid)
			spacing: {
				'xs': '8px',
				'sm': '16px',
				'md': '24px',
				'lg': '32px',
				'xl': '48px',
				'2xl': '64px',
				'3xl': '96px',
			},
			// Sharp Corners (Swiss Design)
			borderRadius: {
				none: '0px',
				sm: '2px',
				DEFAULT: '0px',
				md: '0px',
				lg: '0px',
			},
			// Border Widths
			borderWidth: {
				thin: '1px',
				medium: '2px',
				thick: '3px',
				accent: '4px',
			},
			// Typography Scale
			fontSize: {
				'xs': '12px',
				'sm': '14px',
				'base': '16px',
				'lg': '20px',
				'xl': '24px',
				'2xl': '32px',
				'3xl': '48px',
				'4xl': '64px',
			},
			// Line Heights
			lineHeight: {
				tight: '1.1',
				snug: '1.2',
				normal: '1.3',
				relaxed: '1.5',
				loose: '1.6',
			},
			// Animation Durations
			animation: {
				'fade-in': 'fadeIn 200ms ease-out',
				'slide-up': 'slideUp 200ms ease-out',
			},
			keyframes: {
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				slideUp: {
					'0%': { transform: 'translateY(10px)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
			},
			boxShadow: {
				none: 'none',
				card: '0 1px 3px rgba(0,0,0,0.12)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}