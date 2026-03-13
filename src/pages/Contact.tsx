import { useState } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="section-padding">
      <div className="container-narrow max-w-lg">
        <h1 className="font-display text-4xl mb-4">Contact us</h1>
        <p className="text-muted-foreground text-sm mb-2">
          Have a question? We'd love to hear from you.
        </p>
        <p className="flex items-center gap-1.5 text-sm text-primary mb-8">
          <Mail className="w-4 h-4" /> hello@vivifia.com
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required placeholder="Your name" value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="w-full px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <input
            required type="email" placeholder="Email address" value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="w-full px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <textarea
            required placeholder="Your message" rows={5} value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className="w-full px-4 py-2.5 border rounded-sm text-sm font-body bg-card focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded-sm text-sm font-body font-medium hover:opacity-90 transition-opacity">
            Send message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
