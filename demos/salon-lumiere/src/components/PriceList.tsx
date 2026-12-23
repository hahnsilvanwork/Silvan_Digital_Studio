import Link from "next/link";
import { services, requestHref } from "@/content/services";
import Arrow from "./Arrow";

export default function PriceList({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={detailed ? "prices prices-detailed" : "prices"}>
      {services.map(({ category, slug, items }) => (
        <section key={category} id={detailed ? slug : undefined} className="price-group" aria-labelledby={`${slug}-titel`}>
          <h3 id={`${slug}-titel`}>{category}</h3>
          <ul>
            {items.map(({ id, name, description, price, duration }) => (
              <li key={id} id={detailed ? id : undefined}>
                <Link prefetch={false} href={requestHref(id)} className="price-row" aria-label={`${name}, ${price}, ${duration}: Termin anfragen`}>
                  <span className="price-name">{name}</span>
                  <span className="price-value">{price}</span>
                  <span className="price-more">{detailed ? <>{description}<br /></> : null}{duration.replace("min", "Minuten")}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
