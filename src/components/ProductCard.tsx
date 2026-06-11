import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";

const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const wishlisted = isInWishlist(product.id);

  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
      
      {/* IMAGE */}
      <Link to={`/product/${product.id}`} className="block relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={400}
          height={400}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {product.isNew && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
            NEW
          </span>
        )}

        {product.originalPrice && (
          <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </Link>

      {/* DETAILS */}
      <div className="p-4">

        <Link to={`/product/${product.id}`}>
          <h3 className="font-heading font-semibold text-sm text-foreground mb-1 line-clamp-1 hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* ⭐ RATING */}
        <div className="flex items-center gap-1 mb-2">
          <Star size={12} className="text-primary fill-primary" />
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* 🔥 CONTACT INSTEAD OF PRICE */}
        <div className="flex items-center justify-between">

        <p className="text-sm font-semibold text-primary">
  Contact: 7659995969
</p>

<div className="flex gap-2 mt-2">
  
  {/* 📞 Call */}
  <a
    href="tel:7659995969"
    className="text-xs bg-primary text-white px-3 py-1 rounded"
  >
    Call
  </a>

  {/* 💬 WhatsApp */}
  <a
    href="https://wa.me/917659995969"
    target="_blank"
    rel="noopener noreferrer"
    className="text-xs bg-green-500 text-white px-3 py-1 rounded"
  >
    WhatsApp
  </a>

</div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => toggleWishlist(product.id)}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <Heart
                size={16}
                className={
                  wishlisted
                    ? "text-primary fill-primary"
                    : "text-muted-foreground"
                }
              />
            </button>

            <button
              onClick={() => addToCart(product)}
              className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white text-primary transition-all"
            >
              <ShoppingBag size={16} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;