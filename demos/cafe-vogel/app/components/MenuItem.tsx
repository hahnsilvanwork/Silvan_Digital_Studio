import { formatPrice } from "../data/menu";

export default function MenuItem({ item }: { item: { name: string; desc: string; price: string } }) {
  return (
    <article className="menu-item">
      <h3>{item.name}</h3>
      <span className="menu-price">{formatPrice(item.price)}</span>
      <p>{item.desc}</p>
    </article>
  );
}
