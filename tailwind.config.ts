/** @type {import('tailwindcss').Config} */
import type { Config } from "tailwindcss";

export default {
	content: [
		"./pages/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			transitionProperty: {
				width: 'width',
			},
			colors: {
				"color-1": "hsl(var(--color-1))",
				"color-2": "hsl(var(--color-2))",
				"color-3": "hsl(var(--color-3))",
				"color-4": "hsl(var(--color-4))",
				"color-5": "hsl(var(--color-5))",
				background: 'hsl(var(--background))',
				meetingBackground: 'hsl(var(--meeting-background))',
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
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				buttonPrimary: {
					DEFAULT: 'hsl(var(--button-primary))',
					foreground: 'hsl(var(--button-primary-foreground))'
				},
				dropdown: {
					DEFAULT: 'hsl(var(--drop-down))',
					foreground: 'hsl(var(--drop-down-foreground))'
				},
				border: 'hsl(var(--border))',
				buttonBorder: 'hsl(var(--button-border))',
				buttonBlue: 'hsl(var(--button-blue))',
				iconBlue: 'hsl(var(--icon-blue))',
				input: 'hsl(var(--input))',
				offWhite: 'hsl(var(--off-white))',
				closeWhite: 'hsl(var(--close-white))',
				textChat: 'hsl(var(--text-chat))',
				interviewIcon: 'hsl(var(--interview-icon))',
				tabActive: 'hsl(var(--tab-active))',
				ring: 'hsl(var(--ring))',
				starEmpty: 'hsl(var(--star-empty))',
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				gray: {
					50: "#555555",
					100: "#FFFFFF",
					150: "#3f4046",
					200: "#EFEFEF",
					250: "#3F4346",
					300: "#DADADA",
					350: "#344154",
					400: "#818181",
					450: "#455A64",
					500: "#6F767E",
					600: "#404B53",
					650: "#202427",
					700: "#232830", //"#26282C", //"#2B3034",
					750: "#1A1C22",
					800: "#050A0E",
					850: "#26282C",
					900: "#95959E",

				},
				orange: {
					250: "#FF5810",
					350: "#FF5D5D",
				},
				yellow: {
					150: "#FF900C",
				},
				purple: {
					350: "#5568FE",
					550: "#596BFF",
					600: "#586FEA",
					650: "#2B3480",
					700: "#4F63D2",
					750: "#6246FB",
					300: "#4658BB",
				},
				red: {
					150: "#D32F2F",
					250: "#FF6262",
					650: "#FF5D5D"
				},
				pink: {
					150: "#EC4899",
					250: "#FFB5B5",
					750: "#2c1a22",
				},
				green: {
					150: "#3BA55D",
					250: "#40A954",
					350: "#34A85333",
					450: "#34A85380",
					550: "#87E5A2",
					650: "#96F3D24D",
					750: "#A3FEE3",
				},
				blue: {
					350: "#76d9e6",
				},

				customGray: {
					100: "#252A34",
					150: "#31353B",
					200: "#1E1E1E",
					250: "#B4B4B4",
					300: "#454545",
					350: "#2B303499",
					400: "#282828",
					500: "#848484",
					600: "#C4C4C4",
					700: "#272727",
					800: "#343434",
					850: "#9E9DA6",
					900: "#373C43",
				},

        'gray-alpha-50': 'var(--gray-alpha-50)',
        'gray-alpha-100': 'var(--gray-alpha-100)',
        'gray-alpha-150': 'var(--gray-alpha-150)',
        'gray-alpha-200': 'var(--gray-alpha-200)',
        'gray-alpha-300': 'var(--gray-alpha-300)',
        'gray-alpha-400': 'var(--gray-alpha-400)',
        'gray-alpha-500': 'var(--gray-alpha-500)',
        'gray-alpha-600': 'var(--gray-alpha-600)',
        'gray-alpha-700': 'var(--gray-alpha-700)',
        'gray-alpha-800': 'var(--gray-alpha-800)',
        'gray-alpha-900': 'var(--gray-alpha-900)',
        'gray-alpha-950': 'var(--gray-alpha-950)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				},
				rainbow: {
					"0%": { "background-position": "0%" },
					"100%": { "background-position": "200%" },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				rainbow: "rainbow var(--speed, 2s) infinite linear",
			},
			fontFamily: {
				lato: ["lato", "sans-serif"],
				sans: [
					"lato",
					"BlinkMacSystemFont",
					"-apple-system",
					"Segoe UI",
					"Roboto",
					"Oxygen",
					"Ubuntu",
					"Cantarell",
					"Fira Sans",
					"Droid Sans",
					"Helvetica Neue",
					"Helvetica",
					"Arial",
					"sans-serif",
				],
				'waldenburg-ht': ['"Waldenburg HT"', 'sans-serif'],
				mono: ["Source Code Pro", "Menlo", "monospace"],
				inter: ['Inter', 'sans-serif'],
			},
		}
	},
	plugins: [require("tailwindcss-animate"), require('@tailwindcss/typography')],
} satisfies Config;
