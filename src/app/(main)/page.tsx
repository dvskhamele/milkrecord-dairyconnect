import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import ProductImage from "@/components/menu/ProductImage";
import { dairyNames, dairyCategories } from "@/components/menu/dairy";
import Hero from "@/components/landing/Hero";
import ComboSection from "@/components/landing/ComboSection";
import { getHomeCombos } from "@/lib/combos";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const questions = [
  ["How do I choose a pack size?", "Open the product to check the listed quantity and any available options before adding it to your cart."],
  ["Where can I find discounts?", "Check the Products page for current offers. Enter your coupon at checkout to check eligibility."],
  ["How do I track a delivery?", "Sign in and open My Orders. Select your order to see its latest delivery status."],
  ["How should I store my order?", "Follow the storage and use-by instructions on each pack, including instructions for opened packs."],
];

export default async function Home() {
  const dairy = { category: { name: { in: dairyNames } } };
  const [products, reviews, combos] = await Promise.all([
    prisma.menuItem.findMany({
      where: { ...dairy, isAvailable: true },
      select: { id: true, title: true, imageUrl: true, category: { select: { name: true } } },
      orderBy: { createdAt: "asc" },
      distinct: ["categoryId"],
    }),
    prisma.review.findMany({
      where: { status: "APPROVED", menuItem: dairy },
      select: { id: true, rating: true, comment: true, menuItem: { select: { title: true } } },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    getHomeCombos(),
  ]);

  const featured = dairyNames.flatMap(name => products.filter(p => p.category.name === name)).slice(0, 4);

  return (
    <div className="dc-store">
      <Hero />
      <section className="dc-block">
        <h2>Shop by Category</h2>
        <div className="dc-aisles">
          {dairyCategories.map(({ name, photo }) => (
            <Link key={name} href={"/menu?q=" + encodeURIComponent(name)}>
              <Image width={160} height={120} unoptimized src={"/catalog/" + photo + ".webp"} alt="" />{name}
            </Link>
          ))}
        </div>
      </section>
      <section className="dc-block" id="featured">
        <h2>Featured Dairy Products</h2>
        <p>Milk and dairy essentials</p>
        <div className="grid gap-4 min-[500px]:grid-cols-2 lg:grid-cols-4">
          {featured.map(product => (
            <Link key={product.id} href={"/menu/" + product.id} className="dc-panel group">
              <div className="relative mb-5 aspect-[16/11] overflow-hidden rounded-xl">
                <ProductImage url={product.imageUrl} title={product.title} sizes="300px" />
              </div>
              <span className="flex items-center justify-between gap-2 font-semibold group-hover:text-blue-700">
                {product.title} <ArrowUpRight className="shrink-0 text-blue-600" />
              </span>
            </Link>
          ))}
          {!featured.length && <Link href="/menu">Browse available products →</Link>}
        </div>
      </section>
      <ComboSection deals={combos} />
      <section id="how" className="dc-block">
        <h2>Why Choose DairyConnect?</h2>
        <p>Save delivery addresses, check offers and follow your orders from one account.</p>
        <h3 className="mb-4 text-xl font-semibold">How It Works</h3>
        <ol className="grid gap-4 md:grid-cols-3">
          {["Choose your products and quantities.", "Review your cart and delivery details.", "Follow your delivery in My Orders."].map((step,i) =>
            <li className="dc-panel" key={step}><strong className="mb-3 block text-blue-700">0{i+1}</strong>{step}</li>
          )}
        </ol>
      </section>
      <section className="dc-block">
        <h2>Customer Reviews</h2>
        {reviews.length ? <div className="grid gap-4 md:grid-cols-3">
          {reviews.map(review => <article key={review.id} className="dc-panel break-words">
            <strong>{review.menuItem?.title} · {review.rating}/5</strong>
            <p className="mt-3">{review.comment}</p>
          </article>)}
        </div> : <p>No dairy reviews yet. <Link className="text-blue-700 underline" href="/account/reviews">Review a purchase</Link></p>}
      </section>
      <section id="faq" className="dc-block">
        <h2>Frequently Asked Questions</h2>
        {questions.map(([question,answer]) => <details key={question} className="border-b border-slate-200 py-5">
          <summary className="cursor-pointer font-semibold">{question}</summary>
          <p className="mt-3 text-slate-600">{answer}</p>
        </details>)}
      </section>
    </div>
  );
}
