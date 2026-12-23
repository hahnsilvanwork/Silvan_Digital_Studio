import type { MetadataRoute } from "next";

import { furttalPath, reviewLinkGuidePath } from "../content/local-pages-copy";
import { projects } from "../content/projects";
import type { InternalPath } from "../content/types";
import { SUPPORTED_LOCALES } from "../lib/locales";
import { createProjectPath, localizePath } from "../lib/routes";
import { getSiteOrigin } from "../lib/site-url";

const ROUTES: readonly InternalPath[] = [
  "/",
  "/websites",
  "/reviews",
  "/presence",
  "/automation",
  "/prices",
  "/work",
  "/about",
  "/contact",
  // "/hello" is deliberately absent. It is the destination of a handed-over NFC
  // card, not a page anyone searches for: nothing on the site links to it and
  // its content repeats the main navigation. It still resolves when tapped; it
  // just does not ask to be indexed. See its metadata for the matching robots
  // directive.
  "/imprint",
  "/privacy",
];

/**
 * Record significant content changes per route; never use the build clock.
 */
const CONTENT_REVISIONS: Readonly<Record<string, string>> = {
  '/': '2026-12-23', '/websites': '2026-12-23', '/reviews': '2026-12-23',
  '/presence': '2026-12-23', '/automation': '2026-12-23', '/prices': '2026-12-23', '/work': '2026-12-23',
  '/about': '2026-12-23', '/contact': '2026-12-23', '/privacy': '2026-12-23',
  '/imprint': '2026-10-02',
};

/** The service pages are what a visitor is meant to land on from a search. */
const PRIORITY: Partial<Record<string, number>> = {
  "/": 1,
  "/websites": 0.9,
  "/reviews": 0.9,
  "/presence": 0.8,
  "/automation": 0.8,
  "/prices": 0.8,
  "/work": 0.7,
  "/about": 0.6,
  "/contact": 0.6,
  "/imprint": 0.2,
  "/privacy": 0.2,
};

/** Local and guide pages exist in German only, so they list no alternates. */
const GERMAN_ONLY: readonly { path: string; priority: number }[] = [
  { path: furttalPath, priority: 0.8 },
  { path: reviewLinkGuidePath, priority: 0.7 },
];
const GERMAN_ONLY_REVISION = "2026-12-23";

export default function sitemap(): MetadataRoute.Sitemap {
  const { base } = getSiteOrigin();
  // Pinned to the last content revision rather than to the build clock. With
  // `new Date()` every deployment -- including one that only changed a
  // stylesheet -- told crawlers that all 26 URLs had changed, which trains them
  // to stop trusting the field.
  const paths: InternalPath[] = [
    ...ROUTES,
    ...projects.map((project) => createProjectPath(project.slug)),
  ];

  const localized = paths.flatMap((route) =>
    SUPPORTED_LOCALES.map((locale) => ({
      url: new URL(localizePath(route, locale), base).toString(),
      lastModified: new Date(CONTENT_REVISIONS[route] ?? (route.startsWith('/work/') ? '2026-09-09' : '2026-09-07')),
      changeFrequency: "monthly" as const,
      priority: PRIORITY[route] ?? 0.5,
      // Both languages are listed for every entry, so a crawler is told which
      // pages are translations of each other rather than duplicates.
      alternates: {
        languages: Object.fromEntries(
          SUPPORTED_LOCALES.map((option) => [
            option,
            new URL(localizePath(route, option), base).toString(),
          ]),
        ),
      },
    })),
  );

  const germanOnly = GERMAN_ONLY.map(({ path, priority }) => ({
    url: new URL(path, base).toString(),
    lastModified: new Date(GERMAN_ONLY_REVISION),
    changeFrequency: "monthly" as const,
    priority,
  }));

  return [...localized, ...germanOnly];
}
