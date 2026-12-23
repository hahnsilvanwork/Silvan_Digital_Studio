import type { Locale } from '../../content/types';
import { PRODUCT_RATES, productTotal } from '../../lib/product-pricing';
import styles from './price-table.module.css';

const copy = {
  de: { product: 'Produkt', one: '1 Stück', two: '2 Stück', more: 'Jedes weitere', stand: 'Aufsteller, Schwarz oder Weiss', ask: 'mehrere nach Absprache' },
  en: { product: 'Product', one: '1 item', two: '2 items', more: 'Each extra', stand: 'Stand, black or white', ask: 'several on request' },
} as const;

interface Row { readonly id: string; readonly name: string; readonly price: string }

/** One line per product: what one, two and every further piece costs. */
export function PriceTable({ locale, rows, label }: { readonly locale: Locale; readonly rows: readonly Row[]; readonly label: string }) {
  const c = copy[locale];
  return <table className={styles.table} aria-label={label}>
    <thead><tr><th scope="col">{c.product}</th><th scope="col">{c.one}</th><th scope="col">{c.two}</th><th scope="col">{c.more}</th></tr></thead>
    <tbody>{rows.map(row => {
      const rate = PRODUCT_RATES[row.id as keyof typeof PRODUCT_RATES];
      return <tr key={row.id}><th scope="row">{row.name}</th><td>{row.price}</td><td>CHF {rate.pair}.–</td><td>CHF {rate.additional}.–</td></tr>;
    })}<tr><th scope="row">{c.stand}</th><td>CHF {productTotal('standard-stand', '1')}.–</td><td colSpan={2}>{c.ask}</td></tr></tbody>
  </table>;
}
