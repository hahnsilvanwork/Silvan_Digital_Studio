import type { Metadata } from "next";

import { PricesPage } from "../../../../features/pages/PricesPage";
import { buildPageMetadata } from "../../../../lib/page-metadata";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  page: "prices",
  route: "/prices",
});

export default function Page() {
  return <PricesPage locale="en" />;
}
