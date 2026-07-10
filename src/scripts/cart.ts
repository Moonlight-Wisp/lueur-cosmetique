/**
 * Panier Lueur — état client persistant (localStorage), sans backend.
 * Toute modification émet l'événement `lueur:cart` pour rafraîchir l'UI.
 */
export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const KEY = "lueur_cart";

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function save(items: CartItem[]): void {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent("lueur:cart"));
}

export function addItem(item: Omit<CartItem, "qty">, qty = 1): void {
  const items = getCart();
  const found = items.find((i) => i.id === item.id);
  if (found) found.qty += qty;
  else items.push({ ...item, qty });
  save(items);
}

export function setQty(id: string, qty: number): void {
  let items = getCart();
  if (qty <= 0) {
    items = items.filter((i) => i.id !== id);
  } else {
    const f = items.find((i) => i.id === id);
    if (f) f.qty = qty;
  }
  save(items);
}

export function removeItem(id: string): void {
  save(getCart().filter((i) => i.id !== id));
}

export function clearCart(): void {
  save([]);
}

export function cartCount(): number {
  return getCart().reduce((n, i) => n + i.qty, 0);
}

export function cartTotal(): number {
  return getCart().reduce((n, i) => n + i.price * i.qty, 0);
}

/** Formate un montant en euros, ex. 1234 → « 1 234 € ». */
export function formatEuro(n: number): string {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " €";
}
