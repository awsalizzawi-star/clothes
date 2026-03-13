import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Shield, CheckCircle, Truck, Leaf, ArrowLeft, RotateCcw } from "lucide-react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [tab, setTab] = useState<"description" | "materials" | "size" | "shipping" | "sustainability">("description");

  if (!product) {
    return (
      <div className="section-padding text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Link to="/shop" className="text-primary text-sm hover:underline mt-4 inline-block">← Back to shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size.");
      return;
    }
    addItem(product, selectedSize);
    toast.success(`${product.name} added to cart.`);
  };

  const tabs = [
    { key: "description", label: "Description" },
    { key: "materials", label: "Materials" },
    { key: "size", label: "Size Guide" },
    { key: "shipping", label: "Shipping & Returns" },
    { key: "sustainability", label: "Sustainability" },
  ] as const;

  return (
    <div className="section-padding !py-8">
      <div className="container-narrow">
        <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-3 h-3" /> Back to shop
        </Link>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="aspect-[3/4] bg-muted rounded-lg flex items-center justify-center text-muted-foreground/20 font-display text-7xl font-light">
            {product.brand.charAt(0)}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className="text-[11px] text-muted-foreground font-body mb-1 uppercase tracking-wider">{product.brand}</p>
              <h1 className="font-display text-2xl md:text-3xl font-semibold">{product.name}</h1>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-semibold font-body">€{product.currentPrice}</span>
              <span className="text-muted-foreground line-through text-sm">€{product.originalPrice}</span>
              <span className="badge-discount">-{product.discount}%</span>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="badge-trust"><CheckCircle className="w-3 h-3" /> {product.badge || "New with tags"}</span>
              <span className="badge-trust"><Shield className="w-3 h-3" /> Quality checked</span>
            </div>

            {/* Why discounted */}
            <p className="text-xs text-muted-foreground">
              Why discounted: off-season surplus inventory — new with tags.
            </p>

            {/* Size selector */}
            <div>
              <p className="text-sm font-body font-medium mb-2">Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 border rounded-lg text-sm font-body transition-colors ${
                      selectedSize === s
                        ? "border-foreground bg-foreground text-background"
                        : "hover:border-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {product.inStock && (
                <p className="text-xs text-success mt-2">● In stock</p>
              )}
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className="w-full py-3.5 bg-foreground text-background rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity"
            >
              Add to cart
            </button>

            {/* Quick delivery + returns summary */}
            <div className="text-xs text-muted-foreground flex flex-wrap gap-x-4 gap-y-2">
              <span className="flex items-center gap-1"><Truck className="w-3 h-3" /> Delivery 3–5 days</span>
              <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Returns within 30 days</span>
            </div>

            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> Authentic</span>
              <span className="flex items-center gap-1"><Leaf className="w-3 h-3" /> Less waste</span>
            </div>

            {/* Tabs */}
            <div className="border-t pt-6">
              <div className="flex flex-wrap gap-4 mb-4">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTab(t.key)}
                    className={`text-sm font-body pb-1 transition-colors ${
                      tab === t.key ? "border-b-2 border-primary text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="text-sm text-muted-foreground leading-relaxed">
                {tab === "description" && <p>{product.description}</p>}
                {tab === "materials" && <p>{product.materials}</p>}
                {tab === "size" && (
                  <p>Please refer to the brand's standard sizing. If between sizes, we recommend sizing up for a relaxed fit.</p>
                )}
                {tab === "shipping" && (
                  <div className="space-y-2">
                    <p>Standard shipping: 3–5 business days (€4.95, free over €100).</p>
                    <p>Express shipping: 1–2 business days (€9.95).</p>
                    <p>Returns accepted within 30 days. Items must be unworn with tags attached.</p>
                  </div>
                )}
                {tab === "sustainability" && (
                  <p>This item is unsold off-season inventory. By purchasing it, you help extend its product life and reduce textile waste.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
