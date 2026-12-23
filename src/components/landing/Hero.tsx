import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="dc-hero">
      <div>
        <h1>Fresh Dairy,<br />Delivered to<br /><span>Your Doorstep.</span></h1>
        <p>Shop milk, paneer, curd, butter and ghee in one place. Choose your essentials and order online for doorstep delivery.</p>
        <div className="flex flex-wrap gap-3">
          <Link className="dc-action" href="/menu">Shop Dairy Products <ArrowRight size={18}/></Link>
          <Link className="dc-action dc-outline" href="#featured">Explore Products</Link>
        </div>
      </div>
      <Image unoptimized src="/catalog/hero.webp" alt="Fresh milk served in glassware" width={700} height={560} loading="eager" />
    </section>
  );
}
