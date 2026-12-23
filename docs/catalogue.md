# DairyConnect catalogue database changes

These records were updated in the configured database. A Git push transfers the application and photos only. Before using another database, back it up and reconcile its existing records against the list below. Preserve existing IDs and order references. Use the target application origin with each photo path. Verify the public menu after import.

The initial inspection found seven categories and 22 available items. All 22 had zero order-line and recipe links. Three of the four products in the original Dairy Products category had a photo. Drinks also contained a dairy vanilla milkshake. No combos, coupons or product offers were configured.

The import used the application's Prisma client, category and product creation validators and a serializable transaction. It created eight categories and 41 new products. Five existing products were assigned to the appropriate categories and given local photos. Their original IDs, titles, descriptions and prices were checked against the pre-change snapshot. Seventeen restaurant items were marked unavailable. No deletes, schema changes or reseeding. A follow-up edit removed a coffee reference from the new toned milk description.

The database now holds 15 categories and 63 products. The original categories remain for historical and administrative use. All 45 requested products are present plus the existing vanilla milkshake. All prices added are demonstration prices in USD. Existing currency, availability and price calculations, checkout, account permissions and order workflows remain in place. The two legacy drinks without sizes display example servings of 200 ml for chocolate milk and 300 ml for the vanilla milkshake.

| Store category | Available |
|---|---:|
| Fresh Milk | 8 |
| Curd & Yogurt | 6 |
| Paneer | 4 |
| Butter & Cream | 5 |
| Ghee | 4 |
| Cheese | 5 |
| Flavoured Milk & Dairy Drinks | 8 |
| Dairy Desserts | 6 |
| **Total** | **46** |

## Available products

| Category | Product | USD | Photo |
|---|---|---:|---|
| Fresh Milk | Fresh Cow Milk (1 Litre) | 1.00 | /catalog/milk.webp |
| Fresh Milk | Fresh Buffalo Milk (1 Litre) | 1.20 | /catalog/bottle.webp |
| Fresh Milk | Fresh Cow Milk (500 ml) | 0.55 | /catalog/cow.webp |
| Fresh Milk | Fresh Buffalo Milk (500 ml) | 0.65 | /catalog/buffalo.webp |
| Fresh Milk | Full Cream Milk (1 Litre) | 1.30 | /catalog/whole.webp |
| Fresh Milk | Toned Milk (1 Litre) | 0.95 | /catalog/toned.webp |
| Fresh Milk | Double Toned Milk (1 Litre) | 0.90 | /catalog/double.webp |
| Fresh Milk | Skimmed Milk (1 Litre) | 0.95 | /catalog/skim.webp |
| Curd & Yogurt | Fresh Curd (200 g) | 0.65 | /catalog/curd.webp |
| Curd & Yogurt | Fresh Curd (500 g) | 1.45 | /catalog/curd.webp |
| Curd & Yogurt | Greek Yogurt (200 g) | 1.65 | /catalog/greek.webp |
| Curd & Yogurt | Strawberry Yogurt (125 g) | 0.95 | /catalog/strawberry.webp |
| Curd & Yogurt | Mango Yogurt (125 g) | 0.95 | /catalog/mango.webp |
| Curd & Yogurt | Probiotic Yogurt (200 g) | 1.50 | /catalog/yogurt.webp |
| Paneer | Fresh Paneer (200g) | 2.50 | /catalog/paneer.webp |
| Paneer | Fresh Paneer (500 g) | 5.75 | /catalog/block.webp |
| Paneer | Malai Paneer (200 g) | 2.85 | /catalog/malai.webp |
| Paneer | Low Fat Paneer (200 g) | 2.70 | /catalog/low.webp |
| Butter & Cream | Salted Butter (100 g) | 1.25 | /catalog/butter.webp |
| Butter & Cream | Unsalted Butter (200 g) | 2.45 | /catalog/unsalted.webp |
| Butter & Cream | White Butter (200 g) | 2.65 | /catalog/white.webp |
| Butter & Cream | Fresh Cream (200 ml) | 1.65 | /catalog/cream.webp |
| Butter & Cream | Whipping Cream (250 ml) | 2.40 | /catalog/whip.webp |
| Ghee | Cow Ghee (500 ml) | 6.50 | /catalog/ghee.webp |
| Ghee | Cow Ghee (1 Litre) | 12.50 | /catalog/ghee.webp |
| Ghee | Buffalo Ghee (500 ml) | 7.25 | /catalog/buffalo-ghee.webp |
| Ghee | Desi Ghee (500 ml) | 6.95 | /catalog/desi.webp |
| Cheese | Mozzarella Cheese (200 g) | 2.95 | /catalog/mozzarella.webp |
| Cheese | Cheddar Cheese (200 g) | 3.25 | /catalog/cheddar.webp |
| Cheese | Cheese Slices (200 g) | 2.85 | /catalog/slices.webp |
| Cheese | Cheese Cubes (200 g) | 3.10 | /catalog/cubes.webp |
| Cheese | Processed Cheese (400 g) | 4.95 | /catalog/processed.webp |
| Flavoured Milk & Dairy Drinks | Creamy Vanilla Milkshake | 3.49 | /catalog/vanilla.webp |
| Flavoured Milk & Dairy Drinks | Chocolate Milk | 0.90 | /catalog/chocolate.webp |
| Flavoured Milk & Dairy Drinks | Badam Milk (200 ml) | 1.15 | /catalog/badam.webp |
| Flavoured Milk & Dairy Drinks | Strawberry Milk (200 ml) | 0.95 | /catalog/pink.webp |
| Flavoured Milk & Dairy Drinks | Kesar Milk (200 ml) | 1.25 | /catalog/kesar.webp |
| Flavoured Milk & Dairy Drinks | Mango Lassi (250 ml) | 1.30 | /catalog/lassi.webp |
| Flavoured Milk & Dairy Drinks | Sweet Lassi (250 ml) | 1.05 | /catalog/sweet.webp |
| Flavoured Milk & Dairy Drinks | Masala Buttermilk (250 ml) | 0.85 | /catalog/chaas.webp |
| Dairy Desserts | Shrikhand (200 g) | 2.25 | /catalog/shrikhand.webp |
| Dairy Desserts | Rabri (200 g) | 2.45 | /catalog/rabri.webp |
| Dairy Desserts | Rasmalai (2 pieces) | 2.50 | /catalog/rasmalai.webp |
| Dairy Desserts | Milk Peda (250 g) | 3.75 | /catalog/peda.webp |
| Dairy Desserts | Kulfi (80 ml) | 1.20 | /catalog/kulfi.webp |
| Dairy Desserts | Kheer (200 g) | 1.85 | /catalog/kheer.webp |
