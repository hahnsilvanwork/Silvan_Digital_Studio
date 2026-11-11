import type { Metadata } from "next";

import { reviewLinkGuideCopy, reviewLinkGuidePath } from "../../../../content/local-pages-copy";
import { ReviewLinkGuidePage } from "../../../../features/pages/ReviewLinkGuidePage";
import { buildGermanOnlyMetadata } from "../../../../lib/page-metadata";

export const metadata: Metadata = buildGermanOnlyMetadata({
  path: reviewLinkGuidePath,
  title: reviewLinkGuideCopy.seo.title,
  description: reviewLinkGuideCopy.seo.description,
});

export default function Page() {
  return <ReviewLinkGuidePage />;
}
