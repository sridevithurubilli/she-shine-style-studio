import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { motion } from "framer-motion";

type Product = {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  rating: number;
};

const fadeBlink = {
  hidden: { opacity: 0, y: 80 },
  show: {
    opacity: [0, 0.5, 1],
    y: 0,
    transition: {
      duration: 1.6,
      ease: "easeOut",
    },
  },
};

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory: string = searchParams.get("category") || "all";
  const searchQuery: string = (searchParams.get("search") || "")
    .toLowerCase()
    .trim();

  const [sortBy, setSortBy] = useState<string>("default");
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const filtered = useMemo<Product[]>(() => {
    let list: Product[] =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);

    if (searchQuery) {
      list = list.filter((p) => {
        return (
          p.name.toLowerCase().includes(searchQuery) ||
          p.description.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery)
        );
      });
    }

    if (sortBy === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const setCategory = (cat: string) => {
    const newParams = new URLSearchParams(searchParams);

    if (cat === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", cat);
    }

    setSearchParams(newParams);
  };

  return (
    <div className="container mx-auto px-4 py-8">

      {/* 🔥 HEADER */}
      <motion.div
        className="text-center mb-10"
        variants={fadeBlink}
        initial="hidden"
        whileInView="show"
      >
        <h1 className="text-4xl font-bold mb-2">
          {activeCategory === "all"
            ? "Shop All"
            : activeCategory.replace("-", " ")}
        </h1>

        <p className="text-muted-foreground">
          Find your perfect accessory ✨
        </p>

        {searchQuery && (
          <p className="text-sm text-primary mt-3">
            Showing results for:{" "}
            <span className="font-semibold">"{searchQuery}"</span>
          </p>
        )}
      </motion.div>

      {/* 🔥 FILTER BUTTONS */}
      <div className="flex flex-wrap gap-2 mb-6">

        <button
          onClick={() => setCategory("all")}
          className={`px-4 py-2 rounded-full ${
            activeCategory === "all"
              ? "bg-primary text-white"
              : "bg-muted"
          }`}
        >
          All
        </button>

        {categories.map((c: any) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`px-4 py-2 rounded-full ${
              activeCategory === c.id
                ? "bg-primary text-white"
                : "bg-muted"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* 🔥 PRODUCTS */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* 🔥 NO RESULTS */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">
            No products found.
          </p>
        </div>
      )}
    </div>
  );
};

export default Shop;