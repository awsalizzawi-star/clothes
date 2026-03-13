import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, X, ArrowLeft } from "lucide-react";

const Cart = () => {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const shippingEstimate = subtotal >= 100 ? 0 : 4.95;

  if (items.length === 0) {
    return (
      <div className="section-padding text-center">
        <h1 className="font-display text-3xl mb-4">Your cart is empty</h1>
        <p className="text-muted-foreground text-sm mb-6">Discover authentic brands at outlet prices.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-body font-medium">
          Shop now
        </Link>
      </div>
    );
  }

  return (
    <div className="section-padding !py-8">
      <div className="container-narrow max-w-3xl">
        <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-3 h-3" /> Continue shopping
        </Link>
        <h1 className="font-display text-3xl mb-8">Cart</h1>

        <div className="space-y-4">
          {items.map((item) => (
            <div key={`${item.product.id}-${item.size}`} className="flex gap-4 p-4 border rounded-sm bg-card">
              <div className="w-20 h-24 bg-muted rounded-sm flex items-center justify-center text-muted-foreground/30 font-display text-xl shrink-0">
                {item.product.brand.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-muted-foreground">{item.product.brand}</p>
                    <p className="text-sm font-medium font-body">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">Size: {item.size}</p>
                  </div>
                  <button onClick={() => removeItem(item.product.id, item.size)} className="p-1 text-muted-foreground hover:text-foreground">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border rounded-sm">
                    <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)} className="p-1.5"><Minus className="w-3 h-3" /></button>
                    <span className="px-3 text-sm font-body">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)} className="p-1.5"><Plus className="w-3 h-3" /></button>
                  </div>
                  <span className="text-sm font-semibold font-body">€{(item.product.currentPrice * item.quantity).toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 p-6 border rounded-sm bg-card space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-body">€{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Shipping</span>
            <span className="font-body">{shippingEstimate === 0 ? "Free" : `€${shippingEstimate.toFixed(2)}`}</span>
          </div>
          {subtotal < 100 && (
            <p className="text-xs text-primary">Add €{(100 - subtotal).toFixed(2)} more for free shipping.</p>
          )}
          <div className="flex justify-between text-sm font-semibold border-t pt-3">
            <span>Total</span>
            <span>€{(subtotal + shippingEstimate).toFixed(2)}</span>
          </div>
          <Link
            to="/checkout"
            className="block w-full text-center py-3 bg-primary text-primary-foreground rounded-sm text-sm font-body font-medium hover:opacity-90 transition-opacity mt-4"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
