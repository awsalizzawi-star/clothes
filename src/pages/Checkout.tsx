import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";

const Checkout = () => {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);
  const [orderNumber] = useState(() => `VIV-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
  const shippingCost = subtotal >= 100 ? 0 : 4.95;

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postal: "",
    country: "",
    delivery: "standard",
  });

  const update = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  if (items.length === 0 && !confirmed) {
    return (
      <div className="section-padding text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
        <Link to="/shop" className="text-sm text-primary hover:underline">Shop now →</Link>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="section-padding text-center max-w-md mx-auto">
        <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
        <h1 className="font-display text-3xl mb-2">Order confirmed</h1>
        <p className="text-muted-foreground text-sm mb-2">Order number: <strong className="text-foreground">{orderNumber}</strong></p>
        <p className="text-muted-foreground text-sm mb-8">A confirmation email has been sent to your inbox.</p>
        <Link to="/shop" className="inline-flex bg-primary text-primary-foreground px-6 py-2.5 rounded-sm text-sm font-body font-medium">
          Continue shopping
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setConfirmed(true);
  };

  return (
    <div className="section-padding !py-8">
      <div className="container-narrow max-w-2xl">
        <h1 className="font-display text-3xl mb-8">Checkout</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold font-body mb-3">Contact</h2>
            <input type="email" required placeholder="Email address" value={form.email} onChange={(e) => update("email", e.target.value)} className="w-full px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>

          {/* Shipping */}
          <div>
            <h2 className="text-sm font-semibold font-body mb-3">Shipping address</h2>
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="First name" value={form.firstName} onChange={(e) => update("firstName", e.target.value)} className="px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
              <input required placeholder="Last name" value={form.lastName} onChange={(e) => update("lastName", e.target.value)} className="px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <input required placeholder="Address" value={form.address} onChange={(e) => update("address", e.target.value)} className="w-full mt-3 px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
            <div className="grid grid-cols-2 gap-3 mt-3">
              <input required placeholder="City" value={form.city} onChange={(e) => update("city", e.target.value)} className="px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
              <input required placeholder="Postal code" value={form.postal} onChange={(e) => update("postal", e.target.value)} className="px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
            </div>
            <input required placeholder="Country" value={form.country} onChange={(e) => update("country", e.target.value)} className="w-full mt-3 px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary" />
          </div>

          {/* Delivery */}
          <div>
            <h2 className="text-sm font-semibold font-body mb-3">Delivery</h2>
            <div className="space-y-2">
              <label className={`flex items-center justify-between p-3 border rounded-sm cursor-pointer ${form.delivery === "standard" ? "border-foreground" : ""}`}>
                <div className="flex items-center gap-2">
                  <input type="radio" name="delivery" value="standard" checked={form.delivery === "standard"} onChange={() => update("delivery", "standard")} />
                  <span className="text-sm font-body">Standard (3–5 days)</span>
                </div>
                <span className="text-sm font-body">{shippingCost === 0 ? "Free" : `€${shippingCost.toFixed(2)}`}</span>
              </label>
              <label className={`flex items-center justify-between p-3 border rounded-sm cursor-pointer ${form.delivery === "express" ? "border-foreground" : ""}`}>
                <div className="flex items-center gap-2">
                  <input type="radio" name="delivery" value="express" checked={form.delivery === "express"} onChange={() => update("delivery", "express")} />
                  <span className="text-sm font-body">Express (1–2 days)</span>
                </div>
                <span className="text-sm font-body">€9.95</span>
              </label>
            </div>
          </div>

          {/* Payment placeholder */}
          <div>
            <h2 className="text-sm font-semibold font-body mb-3">Payment</h2>
            <div className="p-4 border rounded-sm bg-muted text-center text-sm text-muted-foreground">
              Pay with card (demo) — no payment will be processed.
            </div>
          </div>

          {/* Summary */}
          <div className="p-4 border rounded-sm bg-card space-y-2">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>€{subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Shipping</span><span>{form.delivery === "express" ? "€9.95" : shippingCost === 0 ? "Free" : `€${shippingCost.toFixed(2)}`}</span></div>
            <div className="flex justify-between text-sm font-semibold border-t pt-2">
              <span>Total</span>
              <span>€{(subtotal + (form.delivery === "express" ? 9.95 : shippingCost)).toFixed(2)}</span>
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded-sm text-sm font-body font-medium hover:opacity-90 transition-opacity">
            Place order (demo)
          </button>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
