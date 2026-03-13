import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How do you ensure items are authentic?",
    a: "We source directly from brands and their authorised distributors. Every item is verified and quality-checked before being listed on VIVIFIA. We do not accept third-party or secondary market inventory.",
  },
  {
    q: "Are items used or second-hand?",
    a: "No. All items on VIVIFIA are brand new with original tags attached. They are unsold or off-season inventory — never previously owned or worn.",
  },
  {
    q: "How does sizing work?",
    a: "Sizing follows each brand's standard size chart. We provide available sizes on each product page. If you're between sizes, we generally recommend sizing up. You can also contact us for specific measurements.",
  },
  {
    q: "How long does shipping take?",
    a: "Standard shipping takes 3–5 business days within Europe. Express shipping (1–2 business days) is also available at checkout. All orders are tracked.",
  },
  {
    q: "What is your returns policy?",
    a: "We accept returns within 30 days of delivery. Items must be unworn, in original condition, with all tags attached. Once we receive and inspect your return, refunds are processed within 5–7 business days.",
  },
  {
    q: "How are refunds processed?",
    a: "Refunds are issued to the original payment method. You'll receive an email confirmation once your return is processed. Please allow 5–7 business days for the refund to appear in your account.",
  },
  {
    q: "Why are prices so much lower?",
    a: "Our items come from past seasons or overproduction runs. Brands offer these at reduced wholesale prices, and we pass the savings on to you — typically 40–60% below the original retail price.",
  },
  {
    q: "Do you ship internationally?",
    a: "Currently, we ship within the EU. We're working on expanding to additional regions. Sign up for our newsletter to stay updated.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="section-padding">
      <div className="container-narrow max-w-2xl">
        <h1 className="font-display text-4xl mb-4">Frequently asked questions</h1>
        <p className="text-muted-foreground mb-10">
          Everything you need to know about shopping on VIVIFIA.
        </p>

        <div className="space-y-0 border-t">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between py-4 text-left"
              >
                <span className="text-sm font-body font-medium pr-4">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <p className="text-sm text-muted-foreground pb-4 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
