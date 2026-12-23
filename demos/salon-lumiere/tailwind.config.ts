import type { Config } from "tailwindcss";

// Nur das Grundgerüst (Preflight) wird gebraucht. Gestaltung: src/app/globals.css.
const config: Config = { content: ["./src/**/*.{ts,tsx}"], theme: { extend: {} }, plugins: [] };
export default config;
