"use client";

import { demoServing } from "./dairy";
import ProductImage from "./ProductImage";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { toast } from "react-toastify";
import { useCart } from "@/context/CartContext";

export type MenuCardItem = {
  id: string;
  title: string;
  description: string;
  price: number;
  priceLabel: string;
  /**
   * The menu price, struck through, when a product offer (/admin/offers)
   * lowers `price`. Null when the dish sells at its normal price.
   */
  oldPriceLabel?: string | null;
  imageUrl: string | null;
  /** False when the owner switched it off OR it is sold out (see soldOut). */
  isAvailable: boolean;
  /** Out of ingredients right now — comes back by itself after a restock. */
  soldOut?: boolean;
  /** Servings still makeable from stock; null/undefined = not stock-tracked. */
  servingsLeft?: number | null;
  calories: number | null;
  fatGrams: number | null;
  proteinGrams: number | null;
  prepTimeMinutes: number | null;
  /** অনুমোদিত review-এর গড়, না থাকলে null। */
  rating: number | null;
  /**
   * ছবির বাঁ কোণে যে ছাড়ের ব্যাজ বসবে ("20%", "$5 Off"), না থাকলে
   * null। কোথা থেকে আসে তা page.tsx-এ — সংক্ষেপে: এই পদটার বা এর
   * শ্রেণির জন্য নির্দিষ্ট করা চালু কুপন।
   */
  discountLabel: string | null;
};

export default function FoodCard({ item }: { item: MenuCardItem }) {
  const { addToCart } = useCart();
  const handleAddToCart = () => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: 1,
      imageUrl: item.imageUrl ?? undefined,
      description: item.description,
    });
    toast.success(`${item.title} added to cart!`);
  };

  const pack = item.title.match(/\(([^()]+)\)$/)?.[1];
  const name = pack ? item.title.slice(0, item.title.lastIndexOf("(")).trim() : item.title;
  const facts = [
    item.prepTimeMinutes != null && item.prepTimeMinutes + " min",
    item.calories != null && item.calories + " kcal",
    item.fatGrams != null && item.fatGrams + " g fat",
    item.proteinGrams != null && item.proteinGrams + " g protein",
  ].filter(Boolean).join(" · ");

  return (
    <article className="dc-card">
      <Link href={"/menu/" + item.id} aria-label={"See " + item.title} className="group">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100">
          <ProductImage url={item.imageUrl} title={item.title} sizes="(min-width: 1024px) 300px, 50vw" />
          {item.discountLabel && <span className="absolute left-2 top-2 rounded-lg bg-blue-800 px-2 py-1 text-xs text-white">{item.discountLabel}</span>}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <span className="rounded-md bg-blue-50 px-2 py-1 text-blue-800">{pack || demoServing(item.title) || "Single pack"}</span>
          <span className={item.isAvailable ? "text-emerald-800" : "text-red-700"}>
            {item.soldOut ? "Sold out" : !item.isAvailable ? "Unavailable" : item.servingsLeft != null && item.servingsLeft <= 5 ? "Only " + item.servingsLeft + " left" : "In stock"}
          </span>
        </div>
        <h3 className="mt-3 font-semibold leading-snug group-hover:text-blue-800">{name}</h3>
        {item.rating !== null && <span className="inline-flex items-center gap-1 text-sm"><Star size={15}/>{item.rating.toFixed(1)}</span>}
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
        {facts && <p className="mt-2 text-xs text-slate-600">{facts}</p>}
      </Link>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
        <div>
          {item.oldPriceLabel && <del className="block text-xs text-slate-500">{item.oldPriceLabel}</del>}
          <strong className="text-lg">{item.priceLabel}</strong>
        </div>
        <button type="button" className="dc-action" onClick={handleAddToCart} disabled={!item.isAvailable}
          aria-label={"Add " + item.title + " to cart"}>
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </article>
  );
}
