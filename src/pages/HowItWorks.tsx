import { CheckCircle, Package, DollarSign, RotateCcw } from "lucide-react";

const HowItWorks = () => (
  <div className="section-padding">
    <div className="container-narrow max-w-2xl">
      <h1 className="font-display text-4xl mb-4">How it works</h1>
      <p className="text-muted-foreground mb-12">
        VIVIFIA partners with European mid-size fashion brands to offer their unsold and off-season inventory — at significantly lower prices.
      </p>

      <div className="space-y-10">
        {[
          {
            icon: Package,
            title: "What is deadstock?",
            desc: "Deadstock refers to brand-new items that were produced but not sold during their original season. These are authentic pieces — never worn, with original tags attached — that would otherwise go to waste.",
          },
          {
            icon: CheckCircle,
            title: "Quality-checked, always",
            desc: "Every item on VIVIFIA goes through a quality control process before listing. We verify authenticity, check for defects, and ensure items meet our standards. If it doesn't pass, it doesn't get listed.",
          },
          {
            icon: DollarSign,
            title: "Why are prices lower?",
            desc: "Because these items are from past seasons or overproduction, brands offer them at reduced prices. We pass those savings on to you — typically 40–60% off the original retail price.",
          },
          {
            icon: RotateCcw,
            title: "Returns made simple",
            desc: "Changed your mind? No problem. We accept returns within 30 days of delivery. Items must be unworn, in original condition, with tags attached. Refunds are processed within 5–7 business days.",
          },
        ].map((item) => (
          <div key={item.title} className="flex gap-4">
            <div className="shrink-0 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <item.icon className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <h2 className="font-display text-xl mb-2">{item.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default HowItWorks;
