import { Link } from "react-router-dom";
import type { Product } from "@/data/products";

const ProductCard = ({ product }: { product: Product }) => {
  const sizeRange = (() => {
    if (!product.sizes?.length) return "";
    if (product.sizes.length === 1) return product.sizes[0];
    return `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`;
  })();

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="aspect-[3/4] bg-muted overflow-hidden mb-3 relative">
        {product.image ? (
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted via-background to-muted">
            <div className="text-muted-foreground/20 font-display text-5xl font-light">
              {product.brand.charAt(0)}
            </div>
          </div>
        )}

        {/* Discount + trust badges */}
        <div className="absolute top-3 left-3 badge-discount">-{product.discount}%</div>
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
          <span className="px-2 py-0.5 text-[10px] rounded-full bg-background/80 backdrop-blur border border-border text-foreground font-medium">
            {product.badge || "New with tags"}
          </span>
          <span className="px-2 py-0.5 text-[10px] rounded-full bg-background/80 backdrop-blur border border-border text-foreground font-medium">
            QC checked
          </span>
        </div>
      </div>

      <div className="space-y-0.5 px-0.5">
        <p className="text-[11px] text-muted-foreground font-body uppercase tracking-wider">{product.brand}</p>
        <p className="text-sm font-body font-medium group-hover:text-primary transition-colors">{product.name}</p>
        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-sm font-semibold">€{product.currentPrice}</span>
          <span className="text-xs text-muted-foreground line-through">€{product.originalPrice}</span>
        </div>
        {sizeRange && <p className="text-[11px] text-muted-foreground font-body">Sizes: {sizeRange}</p>}
      </div>
    </Link>
  );
};

export default ProductCard;
