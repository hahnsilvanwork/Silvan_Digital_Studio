import type { AnchorHTMLAttributes } from "react";
import { BASIS } from "@/lib/pfad";

/** Gewöhnlicher Link. Die Website besteht aus fertigen Seiten und braucht kein Vorausladen im Hintergrund. */
export default function Weg({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a href={BASIS + href} {...rest} />;
}
