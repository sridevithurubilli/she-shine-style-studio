import { Link } from "react-router-dom";
import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { toast } from "sonner";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [checkout, setCheckout] = useState(false);

  if (items.length === 0 && !checkout) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={32} className="text-muted-foreground" />
        </div>
        <h1 className="font-heading text-2xl font-bold text-foreground mb-2">Your Cart is Empty</h1>
        <p className="font-body text-muted-foreground mb-6">Add some beautiful accessories to get started!</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-all shadow-soft"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (checkout) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-lg">
        <h1 className="font-heading text-3xl font-bold text-foreground mb-8 text-center">Checkout ✨</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast.success("Order placed successfully! 🎉 We'll contact you soon.");
            clearCart();
            setCheckout(false);
          }}
          className="space-y-4"
        >
          <input type="text" required placeholder="Full Name" className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-sm outline-none focus:ring-2 focus:ring-primary/30" />
          <input type="tel" required placeholder="Phone Number" className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-sm outline-none focus:ring-2 focus:ring-primary/30" />
          <textarea required placeholder="Delivery Address" rows={3} className="w-full bg-card border border-border rounded-xl px-4 py-3 font-body text-sm outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
          <div className="bg-muted rounded-xl p-4">
            <div className="flex justify-between font-body text-sm mb-1">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold text-foreground">₹{totalPrice}</span>
            </div>
            <div className="flex justify-between font-body text-sm mb-1">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-primary font-semibold">Free</span>
            </div>
            <div className="border-t border-border mt-2 pt-2 flex justify-between font-body font-bold">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
          </div>
          <div className="bg-peach rounded-xl p-4 text-center">
            <p className="font-body text-sm font-semibold text-accent-foreground">💵 Cash on Delivery</p>
            <p className="font-body text-xs text-muted-foreground">Pay when you receive your order</p>
          </div>
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-body font-semibold px-8 py-3.5 rounded-full hover:opacity-90 transition-all shadow-soft"
          >
            Place Order
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm font-body text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft size={16} /> Continue Shopping
      </Link>
      <h1 className="font-heading text-3xl font-bold text-foreground mb-8">Your Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 bg-card rounded-2xl p-4 shadow-soft">
              <Link to={`/product/${product.id}`} className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                <img src={product.image} alt={product.name} loading="lazy" width={96} height={96} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-semibold text-foreground text-sm line-clamp-1">{product.name}</h3>
                <p className="font-body text-sm text-muted-foreground mt-0.5">₹{product.price}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 bg-muted rounded-full px-2">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="p-1.5"><Minus size={14} /></button>
                    <span className="font-body font-semibold text-sm w-6 text-center">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="p-1.5"><Plus size={14} /></button>
                  </div>
                  <button onClick={() => removeFromCart(product.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-6 shadow-soft h-fit sticky top-24">
          <h2 className="font-heading font-bold text-lg text-foreground mb-4">Order Summary</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span className="font-semibold text-foreground">₹{totalPrice}</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="text-primary font-semibold">Free</span>
            </div>
          </div>
          <div className="border-t border-border pt-3 mb-6 flex justify-between font-body font-bold text-foreground">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>
          <button
            onClick={() => setCheckout(true)}
            className="w-full bg-primary text-primary-foreground font-body font-semibold px-8 py-3.5 rounded-full hover:opacity-90 transition-all shadow-soft"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
