import { Leaf, Recycle, TrendingDown } from "lucide-react";

const Sustainability = () => (
  <div className="section-padding">
    <div className="container-narrow max-w-2xl">
      <h1 className="font-display text-4xl mb-4">Sustainability</h1>
      <p className="text-muted-foreground mb-12">
        Fashion often produces more than it sells, leaving a meaningful share of inventory unsold. VIVIFIA helps reduce waste by connecting already-produced items with people who want them.
      </p>

      <div className="space-y-10">
        <div className="flex gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <Recycle className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <h2 className="font-display text-xl mb-2">No new production</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every item on VIVIFIA has already been manufactured. Buying deadstock means no additional raw materials, water, or energy were used to create your purchase for our store.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <h2 className="font-display text-xl mb-2">Reducing textile waste</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Unsold inventory often ends up in landfills or is incinerated. By giving these items a second chance at finding an owner, we help divert clothing from waste streams.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="shrink-0 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
            <Leaf className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <h2 className="font-display text-xl mb-2">Better choices, together</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We believe small choices add up. Choosing deadstock over new production is one way to shop more thoughtfully — without sacrificing quality or style.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 p-4 border rounded-sm bg-muted/50 text-xs text-muted-foreground">
        <strong>Disclaimer:</strong> Sustainability impact depends on individual purchasing choices, logistics, and other factors. We aim to be transparent about what we do and avoid making unsubstantiated environmental claims.
      </div>
    </div>
  </div>
);

export default Sustainability;
