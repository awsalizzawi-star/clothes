import { Link } from "react-router-dom";
import { Shield, CheckCircle, RotateCcw, ArrowRight, Leaf } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useState } from "react";

const Home = () => {
  const [email, setEmail] = useState("");
  const featured = products.slice(0, 8);
  const womenProducts = products.filter(p => p.gender === "Women" || p.gender === "Unisex").slice(0, 4);
  const menProducts = products.filter(p => p.gender === "Men" || p.gender === "Unisex").slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 section-padding !py-20 md:!py-32">
          <div className="container-narrow text-center max-w-2xl mx-auto">
            <p className="text-xs font-body font-medium uppercase tracking-[0.2em] text-muted-foreground mb-4">New Season Outlet</p>
            <h1 className="font-display text-4xl md:text-6xl leading-[1.1] mb-5 font-semibold">
              Authentic brands,<br />
              <span className="gradient-text">off-season prices.</span>
            </h1>
            <p className="text-muted-foreground text-base mb-10 font-body max-w-md mx-auto">
              New-with-tags deadstock, curated and quality-checked. Better prices, less waste.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/shop?gender=Women"
                className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-3 rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity"
              >
                Shop Women <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop?gender=Men"
                className="inline-flex items-center justify-center gap-2 border border-foreground text-foreground px-8 py-3 rounded-full text-sm font-body font-medium hover:bg-foreground hover:text-background transition-colors"
              >
                Shop Men <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust blocks */}
      <section className="section-padding !py-12 border-b">
        <div className="container-narrow grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Shield, title: "Authentic Brands", desc: "Verified inventory from European fashion brands" },
            { icon: CheckCircle, title: "QC Checked", desc: "Every item inspected before shipping to you" },
            { icon: RotateCcw, title: "Easy Returns", desc: "Hassle-free returns within 30 days" },
          ].map((t) => (
            <div key={t.title} className="text-center">
              <t.icon className="w-5 h-5 mx-auto mb-3 text-primary" />
              <h3 className="font-display text-sm font-semibold mb-1">{t.title}</h3>
              <p className="text-xs text-muted-foreground">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Women section */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-semibold">Women</h2>
            <Link to="/shop?gender=Women" className="text-xs font-body font-medium text-muted-foreground hover:text-primary flex items-center gap-1 uppercase tracking-wider">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {womenProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Men section */}
      <section className="section-padding !pt-0">
        <div className="container-narrow">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-semibold">Men</h2>
            <Link to="/shop?gender=Men" className="text-xs font-body font-medium text-muted-foreground hover:text-primary flex items-center gap-1 uppercase tracking-wider">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {menProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-muted/50">
        <div className="container-narrow text-center">
          <h2 className="font-display text-2xl mb-10 font-semibold">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { step: "01", title: "Discover", desc: "Browse curated off-season pieces from quality brands." },
              { step: "02", title: "Buy", desc: "Get authentic items at outlet prices — new with tags." },
              { step: "03", title: "Delivered", desc: "Fast, tracked shipping straight to your door." },
            ].map((s) => (
              <div key={s.step} className="space-y-2">
                <span className="text-3xl font-display gradient-text font-bold">{s.step}</span>
                <h3 className="font-display text-base font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability teaser */}
      <section className="section-padding">
        <div className="container-narrow text-center max-w-lg mx-auto">
          <Leaf className="w-6 h-6 mx-auto mb-4 text-primary" />
          <h2 className="font-display text-2xl mb-3 font-semibold">Extending product life reduces waste</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Every item on VIVIFIA is already produced. By giving it a home, you help reduce textile waste.
          </p>
          <Link to="/sustainability" className="text-sm text-primary font-body font-medium hover:underline">
            Learn more →
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container-narrow text-center max-w-md mx-auto">
          <h2 className="font-display text-xl mb-2 font-semibold">Stay in the loop</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Get notified about new drops and exclusive offers.
          </p>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setEmail("");
            }}
          >
            <input
              type="email"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-full border bg-background text-sm font-body focus:outline-none focus:ring-2 focus:ring-primary/30"
              required
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-foreground text-background rounded-full text-sm font-body font-medium hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Home;
