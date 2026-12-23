export const dairyCategories = [
  { name: "Fresh Milk", photo: "milk" },
  { name: "Curd & Yogurt", photo: "yogurt" },
  { name: "Paneer", photo: "paneer" },
  { name: "Butter & Cream", photo: "butter" },
  { name: "Ghee", photo: "ghee" },
  { name: "Cheese", photo: "cheddar" },
  { name: "Flavoured Milk & Dairy Drinks", photo: "lassi" },
  { name: "Dairy Desserts", photo: "kulfi" },
];

export const dairyNames = dairyCategories.map(category => category.name);

export function localDairyPhoto(url: string) {
  // Demo items use the configured absolute app URL to satisfy the admin
  // URL validator. Resolve bundled files on the current preview host.
  return url.match(/\/catalog\/[a-z-]+\.webp$/)?.[0] ?? url;
}

// Legacy drinks have no size in their stored names. These are sample servings.
export function demoServing(title: string) {
  if (title === "Chocolate Milk") return "200 ml";
  if (title === "Creamy Vanilla Milkshake") return "300 ml";
  return undefined;
}
