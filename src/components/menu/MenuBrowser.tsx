"use client";

import Image from "next/image";
import { useState } from "react";
import { LayoutGrid, Search } from "lucide-react";
import FoodCard, { type MenuCardItem } from "./FoodCard";
import { dairyCategories } from "./dairy";

export type MenuBrowserItem = MenuCardItem;
export type MenuBrowserCategory = {
  id: string;
  name: string;
  items: MenuBrowserItem[];
};

export default function MenuBrowser({ categories, initialQuery }: {
  categories: MenuBrowserCategory[];
  initialQuery: string;
}) {
  const groups = dairyCategories.flatMap(({ name, photo }) => {
    const category = categories.find(c => c.name === name);
    return category ? [{ ...category, photo }] : [];
  });
  const initial = groups.find(group => group.name === initialQuery);
  const [selected, setSelected] = useState(initial?.id ?? "");
  const [query, setQuery] = useState(initial ? "" : initialQuery);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const items = groups
    .filter(group => !selected || group.id === selected)
    .flatMap(group => group.items.filter(item => {
      const text = (item.title + " " + group.name).toLowerCase();
      return terms.every(term => text.includes(term));
    }));

  return (
    <section className="dc-catalog" aria-label="Product catalog">
      <label className="dc-search">
        <Search size={20} aria-hidden />
        <input type="search" placeholder="Search milk, paneer, ghee…" aria-label="Search products"
          value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <div className="dc-filters" role="group" aria-label="Product categories">
        <button type="button" aria-pressed={!selected} onClick={() => { setSelected(""); setQuery(""); }}>
          <LayoutGrid size={22} />All
        </button>
        {groups.map(group => (
          <button key={group.id} type="button" aria-pressed={selected === group.id}
            onClick={() => { setSelected(group.id); setQuery(""); }}>
            <Image src={"/catalog/" + group.photo + ".webp"} width={36} height={36} alt="" />
            {group.name}
          </button>
        ))}
      </div>
      <div className="mt-5 mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
          {groups.find(group => group.id === selected)?.name ?? "All products"}
        </h2>
        <span role="status" className="text-sm text-slate-600">{items.length} products · Demo pricing</span>
      </div>
      {items.length ? (
        <div className="dc-products">
          {items.map(item => <FoodCard key={item.id} item={item} />)}
        </div>
      ) : (
        <div className="dc-panel text-center">
          <p>No matching products in this selection.</p>
          <button className="mt-3 text-blue-800 underline" type="button"
            onClick={() => { setSelected(""); setQuery(""); }}>Show all products</button>
        </div>
      )}
    </section>
  );
}
