import pickle from "@/assets/product-pickle.jpg";
import mango from "@/assets/product-mango.jpg";
import fish from "@/assets/product-fish.jpg";
import chicken from "@/assets/product-chicken.jpg";
import honey from "@/assets/product-honey.jpg";
import bamboo from "@/assets/product-bamboo.jpg";

export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  unit: string;
  image: string;
  description: string;
  tags?: string[];
};

export const products: Product[] = [
  {
    slug: "hill-amrapali-mango-standard",
    name: "Hill Amrapali Mango — Standard (5/6 pc)",
    category: "Seasonal Fruit",
    price: 1680,
    oldPrice: 1880,
    unit: "5–6 pcs",
    image: mango,
    description: "Tree-ripened Amrapali mangoes grown on terraced hill orchards. Naturally sweet, fiber-free, chemical free.",
    tags: ["top-selling", "just-for-you"],
  },
  {
    slug: "hill-amrapali-mango-premium",
    name: "Hill Amrapali Mango — Premium (4/5 pc)",
    category: "Seasonal Fruit",
    price: 1800,
    oldPrice: 1980,
    unit: "4–5 pcs",
    image: mango,
    description: "Hand-picked premium grade Amrapali mangoes from the highest terraces.",
    tags: ["top-selling", "just-for-you"],
  },
  {
    slug: "mixed-pickle-combo-3",
    name: "Mixed Hill Pickle Combo (3 jars)",
    category: "Pickles",
    price: 890,
    oldPrice: 980,
    unit: "3 × 200g",
    image: pickle,
    description: "Three jars of our signature hill pickles — mango, tamarind, and wild boroi.",
    tags: ["top-selling", "pickles"],
  },
  {
    slug: "boroi-tetul-pickle-combo-6",
    name: "Boroi & Tamarind Pickle Combo (6 jars)",
    category: "Pickles",
    price: 880,
    oldPrice: 980,
    unit: "6 × 100g",
    image: pickle,
    description: "Family-sized combo of wild boroi and tamarind pickles, slow cured.",
    tags: ["top-selling", "pickles"],
  },
  {
    slug: "wild-hill-pickle",
    name: "Wild Hill Pickle Jar",
    category: "Pickles",
    price: 450,
    oldPrice: 520,
    unit: "500g jar",
    image: pickle,
    description: "Slow-cured tamarind and chili pickle in cold-pressed mustard oil.",
    tags: ["pickles"],
  },
  {
    slug: "tamarind-chili-pickle",
    name: "Tamarind Chili Pickle",
    category: "Pickles",
    price: 1290,
    oldPrice: 1470,
    unit: "1 kg",
    image: pickle,
    description: "Tangy tamarind cured with hill chilies and sun-dried spices.",
    tags: ["top-selling", "pickles"],
  },
  {
    slug: "bash-kurul-pickle",
    name: "Bamboo Shoot & Tamarind Pickle",
    category: "Pickles",
    price: 1950,
    oldPrice: 2450,
    unit: "800g net",
    image: bamboo,
    description: "Bamboo shoot, dhaniya, mango and tamarind cured into a rich hill pickle.",
    tags: ["pickles"],
  },
  {
    slug: "hill-thai-mirich-pickle",
    name: "Hill Thai Chili Pickle",
    category: "Pickles",
    price: 490,
    oldPrice: 650,
    unit: "400g net",
    image: pickle,
    description: "Fiery Thai chili pickle, slow cooked in mustard oil.",
    tags: ["pickles"],
  },
  {
    slug: "kaptai-lake-fish",
    name: "Kaptai Lake Fish (Bacha)",
    category: "Lake & River",
    price: 1300,
    oldPrice: 1600,
    unit: "1 kg",
    image: fish,
    description: "Fresh-water Bacha caught from the highland lake and packed same morning.",
    tags: ["lake", "top-selling"],
  },
  {
    slug: "kaptai-deshi-shing",
    name: "Kaptai Deshi Shing",
    category: "Lake & River",
    price: 1050,
    oldPrice: 1100,
    unit: "1 kg",
    image: fish,
    description: "Wild caught deshi shing from clear hill-fed waters.",
    tags: ["lake"],
  },
  {
    slug: "kaptai-deshi-kachki",
    name: "Kaptai Deshi Kachki",
    category: "Lake & River",
    price: 1300,
    oldPrice: 1450,
    unit: "500g",
    image: fish,
    description: "Small lake fish, sun cleaned and packed.",
    tags: ["lake"],
  },
  {
    slug: "pahar-chhoto-chingri",
    name: "Hill Chhoto Chingri (Dry)",
    category: "Lake & River",
    price: 880,
    oldPrice: 950,
    unit: "250g",
    image: fish,
    description: "Small dried hill shrimp — intense flavor for curries and bhortas.",
    tags: ["lake"],
  },
  {
    slug: "hilly-chicken-golachila",
    name: "Hilly Chicken — Golachila",
    category: "Hilly Chicken",
    price: 850,
    unit: "per piece",
    image: chicken,
    description: "Free range hilly chicken raised on grain and greens.",
    tags: ["chicken", "top-selling"],
  },
  {
    slug: "hilly-chicken-king-rata",
    name: "Hilly Chicken King Rata — 2kg+",
    category: "Hilly Chicken",
    price: 1700,
    unit: "2 kg+",
    image: chicken,
    description: "Premium large hilly chicken, dressed and ready to cook.",
    tags: ["chicken"],
  },
  {
    slug: "hilly-chicken-mini",
    name: "Hilly Chicken Mini",
    category: "Hilly Chicken",
    price: 850,
    unit: "per piece",
    image: chicken,
    description: "Smaller hilly chicken, perfect for a family meal.",
    tags: ["chicken"],
  },
  {
    slug: "hilly-chicken-monstar",
    name: "Hilly Chicken Monster — 2.5kg+",
    category: "Hilly Chicken",
    price: 2200,
    unit: "2.5 kg+",
    image: chicken,
    description: "The biggest of the flock — for a feast.",
    tags: ["chicken"],
  },
  {
    slug: "wild-forest-honey",
    name: "Wild Forest Honey",
    category: "Pantry",
    price: 820,
    oldPrice: 950,
    unit: "500g jar",
    image: honey,
    description: "Raw, unfiltered honey gathered from wild hives in the hill forests.",
    tags: ["just-for-you"],
  },
  {
    slug: "fresh-bamboo-shoots",
    name: "Fresh Bamboo Shoots",
    category: "Vegetables",
    price: 260,
    unit: "500g",
    image: bamboo,
    description: "Tender young bamboo shoots, hand-harvested and cleaned.",
    tags: ["just-for-you"],
  },
];

export const categories = [
  "All",
  "Pickles",
  "Seasonal Fruit",
  "Lake & River",
  "Hilly Chicken",
  "Pantry",
  "Vegetables",
];

export const categoryTiles = [
  { name: "Hill Wild Pickles", category: "Pickles", image: pickle },
  { name: "Amrapali Mango", category: "Seasonal Fruit", image: mango },
  { name: "Kaptai Lake Fish", category: "Lake & River", image: fish },
  { name: "Hilly Chicken", category: "Hilly Chicken", image: chicken },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byTag = (tag: string) => products.filter((p) => p.tags?.includes(tag));
export const byCategory = (c: string) => products.filter((p) => p.category === c);
