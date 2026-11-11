import type { Metadata } from "next";

import { furttalCopy, furttalPath } from "../../../content/local-pages-copy";
import { FurttalPage } from "../../../features/pages/FurttalPage";
import { buildGermanOnlyMetadata } from "../../../lib/page-metadata";

export const metadata: Metadata = buildGermanOnlyMetadata({
  path: furttalPath,
  title: furttalCopy.seo.title,
  description: furttalCopy.seo.description,
});

export default function Page() {
  return <FurttalPage />;
}
