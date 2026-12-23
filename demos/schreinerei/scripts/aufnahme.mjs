// Kleine Hülle um Playwright: bündelt das Studio und liefert PNG-Daten zurück.
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

export const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const haupt = createRequire(path.resolve(wurzel, "../../package.json"));
export const sharp = haupt("sharp");
const { chromium } = haupt("@playwright/test");

export async function studio() {
  const { outputFiles } = await build({ entryPoints: [path.join(wurzel, "scripts/studio.ts")], bundle: true, write: false, format: "iife", target: "es2022", logLevel: "error" });
  const schrift = (await readFile(path.join(wurzel, "public/fonts/archivo.woff2"))).toString("base64");
  const browser = await chromium.launch({ args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] });
  const seite = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1 });
  seite.on("console", (m) => { if (!m.text().includes("X4122") && ["error", "warning"].includes(m.type())) console.log("  ", m.type(), m.text().slice(0, 600)); });
  seite.on("pageerror", (e) => console.log("  Fehler", e.message));
  await seite.setContent(`<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${schrift});font-weight:100 900}body{margin:0;font-family:Archivo}</style><body></body>`);
  await seite.addScriptTag({ content: outputFiles[0].text });
  const png = (url) => Buffer.from(url.split(",")[1], "base64");
  return {
    aufnahme: async (...a) => png(await seite.evaluate((x) => window.aufnahme(...x), a)),
    planer: async (...a) => png(await seite.evaluate((x) => window.planer(...x), a)),
    seite, ende: () => browser.close(),
  };
}
