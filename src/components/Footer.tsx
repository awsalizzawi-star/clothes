import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-muted/30">
    <div className="container-narrow section-padding !py-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-display text-sm font-semibold mb-4 tracking-[0.1em]">VIVIFIA</h4>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Authentic brands, off-season prices. Less waste, better value.
          </p>
        </div>
        <div>
          <h5 className="text-[11px] font-body font-semibold mb-4 uppercase tracking-wider text-muted-foreground">Shop</h5>
          <div className="space-y-2.5 text-sm">
            <Link to="/shop?gender=Women" className="block text-foreground/70 hover:text-primary transition-colors">Women</Link>
            <Link to="/shop?gender=Men" className="block text-foreground/70 hover:text-primary transition-colors">Men</Link>
            <Link to="/shop" className="block text-foreground/70 hover:text-primary transition-colors">All Products</Link>
          </div>
        </div>
        <div>
          <h5 className="text-[11px] font-body font-semibold mb-4 uppercase tracking-wider text-muted-foreground">Company</h5>
          <div className="space-y-2.5 text-sm">
            <Link to="/how-it-works" className="block text-foreground/70 hover:text-primary transition-colors">How It Works</Link>
            <Link to="/sustainability" className="block text-foreground/70 hover:text-primary transition-colors">Sustainability</Link>
            <Link to="/faq" className="block text-foreground/70 hover:text-primary transition-colors">FAQ</Link>
            <Link to="/contact" className="block text-foreground/70 hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h5 className="text-[11px] font-body font-semibold mb-4 uppercase tracking-wider text-muted-foreground">Legal</h5>
          <div className="space-y-2.5 text-sm">
            <Link to="/terms" className="block text-foreground/70 hover:text-primary transition-colors">Terms</Link>
            <Link to="/privacy" className="block text-foreground/70 hover:text-primary transition-colors">Privacy</Link>
            <Link to="/returns-policy" className="block text-foreground/70 hover:text-primary transition-colors">Returns</Link>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t text-center text-[11px] text-muted-foreground">
        © {new Date().getFullYear()} VIVIFIA. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
