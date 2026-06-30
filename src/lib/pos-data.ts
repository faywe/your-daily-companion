import {
  ShoppingBag,
  Coffee,
  Leaf,
  Croissant,
  EggFried,
  CupSoda,
  type LucideIcon,
} from "lucide-react";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sku: string;
  image: string;
  tint: string;
};

export type Category = {
  id: string;
  name: string;
  Icon: LucideIcon;
  count: number;
  tint: string;
};

export const categories: Category[] = [
  { id: "all", name: "All items", Icon: ShoppingBag, count: 48, tint: "bg-rose-50 text-rose-600" },
  { id: "coffee", name: "Coffee", Icon: Coffee, count: 12, tint: "bg-amber-50 text-amber-700" },
  { id: "tea", name: "Tea", Icon: Leaf, count: 8, tint: "bg-emerald-50 text-emerald-700" },
  { id: "bakery", name: "Bakery", Icon: Croissant, count: 14, tint: "bg-orange-50 text-orange-700" },
  { id: "brunch", name: "Brunch", Icon: EggFried, count: 9, tint: "bg-lime-50 text-lime-700" },
  { id: "drinks", name: "Cold drinks", Icon: CupSoda, count: 5, tint: "bg-sky-50 text-sky-700" },
];

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=70`;

export const products: Product[] = [
  { id: "p1", name: "Espresso", category: "coffee", price: 3.5, cost: 1.1, stock: 240, sku: "ESP-001", image: img("photo-1510707577719-ae7c14805e3a"), tint: "bg-amber-50" },
  { id: "p2", name: "Cappuccino", category: "coffee", price: 4.8, cost: 1.4, stock: 180, sku: "CAP-002", image: img("photo-1572442388796-11668a67e53d"), tint: "bg-stone-50" },
  { id: "p3", name: "Flat White", category: "coffee", price: 4.5, cost: 1.3, stock: 96, sku: "FLW-003", image: img("photo-1517256064527-09c73fc73e38"), tint: "bg-orange-50" },
  { id: "p4", name: "Honey Lavender Latte", category: "coffee", price: 5.8, cost: 2.1, stock: 8, sku: "HLL-004", image: img("photo-1561882468-9110e03e0f78"), tint: "bg-violet-50" },
  { id: "p5", name: "Matcha Latte", category: "tea", price: 5.5, cost: 1.9, stock: 64, sku: "MAT-005", image: img("photo-1536256263959-770b48d82b0a"), tint: "bg-emerald-50" },
  { id: "p6", name: "Earl Grey", category: "tea", price: 3.8, cost: 0.8, stock: 110, sku: "ERL-006", image: img("photo-1597481499750-3e6b22637e12"), tint: "bg-stone-50" },
  { id: "p7", name: "Butter Croissant", category: "bakery", price: 3.2, cost: 1.0, stock: 24, sku: "CRO-007", image: img("photo-1555507036-ab1f4038808a"), tint: "bg-orange-50" },
  { id: "p8", name: "Choco Cookie", category: "bakery", price: 2.4, cost: 0.6, stock: 4, sku: "COK-008", image: img("photo-1499636136210-6f4ee915583e"), tint: "bg-amber-50" },
  { id: "p9", name: "Blueberry Muffin", category: "bakery", price: 3.6, cost: 1.1, stock: 18, sku: "MUF-009", image: img("photo-1607958996333-41aef7caefaa"), tint: "bg-indigo-50" },
  { id: "p10", name: "Avocado Toast", category: "brunch", price: 8.5, cost: 3.2, stock: 32, sku: "AVT-010", image: img("photo-1588137378633-dea1336ce1e2"), tint: "bg-lime-50" },
  { id: "p11", name: "Eggs Benedict", category: "brunch", price: 12.5, cost: 4.8, stock: 22, sku: "EGB-011", image: img("photo-1608039829572-78524f79c4c7"), tint: "bg-yellow-50" },
  { id: "p12", name: "Iced Lemonade", category: "drinks", price: 4.2, cost: 0.9, stock: 56, sku: "LEM-012", image: img("photo-1556679343-c7306c1976bc"), tint: "bg-yellow-50" },
];

export type OrderStatus = "paid" | "due" | "refunded";
export type Order = {
  id: string;
  customer: string;
  items: number;
  amount: number;
  status: OrderStatus;
  method: "cash" | "card" | "wallet";
  time: string;
};

export const orders: Order[] = [
  { id: "INV-2391", customer: "Abdul Karim", items: 4, amount: 248.0, status: "paid", method: "card", time: "10:42 AM" },
  { id: "INV-2390", customer: "Maya Chen", items: 12, amount: 1240.0, status: "due", method: "cash", time: "10:18 AM" },
  { id: "INV-2389", customer: "Walk-in", items: 2, amount: 36.5, status: "paid", method: "wallet", time: "9:51 AM" },
  { id: "INV-2388", customer: "Jonas Berg", items: 5, amount: 92.4, status: "paid", method: "card", time: "9:32 AM" },
  { id: "INV-2387", customer: "Aiko Tanaka", items: 1, amount: 5.8, status: "refunded", method: "card", time: "9:14 AM" },
  { id: "INV-2386", customer: "Walk-in", items: 3, amount: 18.6, status: "paid", method: "cash", time: "8:58 AM" },
  { id: "INV-2385", customer: "Sarah Lee", items: 6, amount: 124.0, status: "paid", method: "card", time: "8:40 AM" },
];

export type Customer = { id: string; name: string; phone: string; visits: number; spent: number; tier: "new" | "regular" | "vip" };
export const customers: Customer[] = [
  { id: "c1", name: "Abdul Karim", phone: "+1 (415) 555-0184", visits: 28, spent: 1240, tier: "vip" },
  { id: "c2", name: "Maya Chen", phone: "+1 (415) 555-0118", visits: 14, spent: 612, tier: "regular" },
  { id: "c3", name: "Jonas Berg", phone: "+1 (415) 555-0192", visits: 7, spent: 248, tier: "regular" },
  { id: "c4", name: "Aiko Tanaka", phone: "+1 (415) 555-0144", visits: 22, spent: 980, tier: "vip" },
  { id: "c5", name: "Sarah Lee", phone: "+1 (415) 555-0173", visits: 3, spent: 92, tier: "new" },
  { id: "c6", name: "Diego Vargas", phone: "+1 (415) 555-0166", visits: 9, spent: 412, tier: "regular" },
];

export type Staff = { id: string; name: string; role: string; status: "on" | "off"; shift: string; sales: number };
export const staff: Staff[] = [
  { id: "s1", name: "Shaidul Khan", role: "Owner", status: "on", shift: "8:00 – 18:00", sales: 4280 },
  { id: "s2", name: "Lina Park", role: "Lead cashier", status: "on", shift: "8:00 – 16:00", sales: 2140 },
  { id: "s3", name: "Marco Russo", role: "Cashier", status: "on", shift: "10:00 – 18:00", sales: 1620 },
  { id: "s4", name: "Nadia Hassan", role: "Barista", status: "off", shift: "Off today", sales: 0 },
];

export const stores = [
  { id: "downtown", name: "Downtown flagship", address: "412 Market St", staff: 12, status: "Open" },
  { id: "harbor", name: "Harbor kiosk", address: "Pier 9, Bay Loop", staff: 4, status: "Open" },
  { id: "midtown", name: "Midtown express", address: "88 Pine Ave", staff: 6, status: "Closed" },
];

export const revenueByDay = [
  { day: "Mon", sales: 820, target: 1000 },
  { day: "Tue", sales: 1240, target: 1000 },
  { day: "Wed", sales: 980, target: 1000 },
  { day: "Thu", sales: 1480, target: 1000 },
  { day: "Fri", sales: 1820, target: 1200 },
  { day: "Sat", sales: 2240, target: 1500 },
  { day: "Sun", sales: 1680, target: 1500 },
];

export const bestSellers = ["p2", "p10", "p5", "p1", "p7"].map((id) => products.find((p) => p.id === id)!);
export const lowStock = products.filter((p) => p.stock <= 10);

export const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
