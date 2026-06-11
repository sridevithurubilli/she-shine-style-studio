import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingBag, Star, ArrowLeft, Minus, Plus } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground text-lg">Product not found.</p>
        <Link to="/shop" className="text-primary mt-4 inline-block hover:underline">
          ← Back to Shop
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
  };

  return (
    <div className="container mx-auto px-4 py-8">

      <Link
        to="/shop"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6"
      >
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">

        {/* IMAGE */}
        <div className="rounded-2xl overflow-hidden shadow-soft">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
        </div>

        {/* DETAILS */}
        <div className="flex flex-col justify-center">

          {product.isNew && (
            <span className="inline-block w-fit bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-3">
              ✨ New Arrival
            </span>
          )}

          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {product.name}
          </h1>

          {/* ⭐ Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.floor(product.rating)
                      ? "text-primary fill-primary"
                      : "text-muted"
                  }
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              ({product.reviews} reviews)
            </span>
          </div>

          {/* 🔥 PRICE REMOVED → CONTACT ADDED */}
          <div className="mb-6">
            <p className="text-xl font-semibold text-primary">
              Contact: 7659995969
            </p>

            <div className="flex gap-3 mt-3">
              
              {/* 📞 Call */}
              <a
                href="tel:7659995969"
                className="bg-primary text-white px-4 py-2 rounded"
              >
                Call Now
              </a>

              {/* 💬 WhatsApp */}
              <a
                href={`https://wa.me/917659995969?text=Hi%20I%20am%20interested%20in%20${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                WhatsApp
              </a>

            </div>
          </div>

          <p className="text-muted-foreground mb-8">
            {product.description}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 bg-muted rounded-full px-3">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus size={16} />
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)}>
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-3">

            {/* (Optional) Add to Cart keep/remove as you want */}
            <button
              onClick={handleAdd}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-8 py-3 rounded-full"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-full border ${
                wishlisted ? "bg-primary/10 border-primary" : "border-border"
              }`}
            >
              <Heart
                size={20}
                className={
                  wishlisted
                    ? "text-primary fill-primary"
                    : "text-muted-foreground"
                }
              />
            </button>

          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold mb-8">
            You May Also Like
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;