import { afterEach, describe, expect, it, vi } from "vitest";

import robots from "../../src/app/robots";
import sitemap from "../../src/app/sitemap";
import { projects } from "../../src/content/projects";
import { buildPageMetadata } from "../../src/lib/page-metadata";
import { getSiteOrigin } from "../../src/lib/site-url";

/**
 * Home, four services, work, about, contact, imprint, privacy.
 *
 * `/hello` is not counted: it is the destination of a handed-over NFC card and
 * carries robots noindex, so it is deliberately kept out of the sitemap.
 */
const ROUTE_COUNT = 10;

function clearOrigin() {
  vi.stubEnv("VERCEL_ENV", "");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
  vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
  vi.stubEnv("VERCEL_URL", "");
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("site origin", () => {
  it("never indexes an explicit preview even with a production URL configured", () => {
    clearOrigin();
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://silvandigital.ch");
    vi.stubEnv("VERCEL_URL", "preview.vercel.app");
    expect(getSiteOrigin().isCanonical).toBe(false);
    expect(getSiteOrigin().base.origin).toBe("https://preview.vercel.app");
    expect(robots().rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    expect(buildPageMetadata({ locale: "de", page: "reviews", route: "/reviews" }).robots).toMatchObject({ index: false });
  });

  it.each(["https://user:pass@example.com", "https://example.com/path", "https://example.com/?name=private", "https://example.com/#private", "https://localhost", "https://127.0.0.1", "https://[::1]", "https://example.com:8443", "https://intranet"])("rejects non-public/non-origin configuration %s", (value) => {
    clearOrigin();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", value);
    expect(getSiteOrigin().isCanonical).toBe(false);
  });
  it("treats a configured https domain as canonical", () => {
    clearOrigin();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://silvan.ch");

    expect(getSiteOrigin()).toMatchObject({ isCanonical: true });
    expect(getSiteOrigin().base.origin).toBe("https://silvan.ch");
  });

  it.each(["http://silvan.ch", "not a url", "  "])(
    "refuses %s as a canonical origin",
    (value) => {
      clearOrigin();
      vi.stubEnv("NEXT_PUBLIC_SITE_URL", value);

      expect(getSiteOrigin().isCanonical).toBe(false);
    },
  );

  it("uses the deployment address but never calls it canonical", () => {
    clearOrigin();
    vi.stubEnv("VERCEL_URL", "silvan-abc123.vercel.app");

    expect(getSiteOrigin()).toMatchObject({ isCanonical: false });
    expect(getSiteOrigin().base.origin).toBe("https://silvan-abc123.vercel.app");
  });

  it("falls back to localhost with nothing configured", () => {
    clearOrigin();

    expect(getSiteOrigin().base.origin).toBe("http://localhost:3000");
    expect(getSiteOrigin().isCanonical).toBe(false);
  });
});

describe("robots", () => {
  it("keeps a preview deployment out of the index entirely", () => {
    clearOrigin();
    vi.stubEnv("VERCEL_URL", "silvan-abc123.vercel.app");

    const result = robots();

    expect(result.rules).toEqual([{ userAgent: "*", disallow: "/" }]);
    expect(result.sitemap).toBeUndefined();
  });

  it("opens up and points at the sitemap once a domain exists", () => {
    clearOrigin();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://silvan.ch");

    const result = robots();

    expect(result.rules).toEqual([{ userAgent: "*", allow: "/" }]);
    expect(result.sitemap).toBe("https://silvan.ch/sitemap.xml");
  });
});

describe("sitemap", () => {
  it("covers every route and project in both languages", () => {
    clearOrigin();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://silvan.ch");

    const entries = sitemap();

    // Plus the German-only Furttal page and review-link guide.
    expect(entries).toHaveLength((ROUTE_COUNT + projects.length) * 2 + 2);
    expect(entries.map((entry) => entry.url)).toContain("https://silvan.ch/webdesign-furttal");

    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls).toContain("https://silvan.ch/reviews");
    expect(urls).toContain("https://silvan.ch/en/reviews");
    expect(urls).toContain("https://silvan.ch/imprint");
    expect(urls).toContain("https://silvan.ch/en/privacy");
    expect(urls).toContain("https://silvan.ch/work/schreinerei");
    expect(urls).toContain("https://silvan.ch/en/work/schreinerei");

    for (const entry of entries) {
      expect(entry.url.startsWith("https://silvan.ch")).toBe(true);
      const germanOnly = /\/(webdesign-furttal|ratgeber\/)/.test(entry.url);
      expect(Object.keys(entry.alternates?.languages ?? {})).toEqual(germanOnly ? [] : ["de", "en"]);
    }
  });
});

describe("page metadata", () => {
  it("describes the broad NFC and QR offer in both languages", () => {
    clearOrigin();

    for (const locale of ["de", "en"] as const) {
      const metadata = buildPageMetadata({
        locale,
        page: "reviews",
        route: "/reviews",
      });

      expect(metadata.title).toMatch(/NFC.*QR/);
      expect(metadata.description).toMatch(/Speisekarte|Menü|menu/i);
    }
  });

  it("claims a canonical only once a domain is configured", () => {
    clearOrigin();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://silvan.ch");

    const withDomain = buildPageMetadata({
      locale: "de",
      page: "reviews",
      route: "/reviews",
    });

    expect(withDomain.alternates?.canonical).toBe("/reviews");
    expect(withDomain.robots).toBeUndefined();

    clearOrigin();

    const preview = buildPageMetadata({
      locale: "de",
      page: "reviews",
      route: "/reviews",
    });

    expect(preview.alternates?.canonical).toBeUndefined();
    expect(preview.robots).toMatchObject({ index: false });
  });

  it("always describes both languages and a localized share card", () => {
    clearOrigin();

    for (const [locale, path] of [
      ["de", "/reviews"],
      ["en", "/en/reviews"],
    ] as const) {
      const metadata = buildPageMetadata({ locale, page: "reviews", route: "/reviews" });

      expect(metadata.alternates?.languages).toMatchObject({
        de: "/reviews",
        en: "/en/reviews",
        "x-default": "/reviews",
      });
      expect(metadata.openGraph?.url).toBe(path);
      expect(metadata.openGraph).toMatchObject({
        images: [expect.objectContaining({ url: `/images/teilen/reviews-${locale}.jpg` })],
      });
    }
  });
});
