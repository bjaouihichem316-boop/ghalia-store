"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "react-hot-toast";
import { Send, Sparkles } from "lucide-react";

const productTypes = [
  "Necklace", "Earrings", "Bracelet", "Ring",
  "Handbag", "Tote", "Clutch", "Crossbody Bag",
  "Scarf", "Wrap", "Belt", "Wallet",
  "Other Accessory",
];

export default function CustomOrderPage() {
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    phone: "",
    productType: "",
    description: "",
    preferredMaterial: "",
    preferredColor: "",
    budgetMin: "",
    budgetMax: "",
    deadline: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/custom-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Your custom order request has been submitted! We'll be in touch within 2-3 business days.");
        setFormData({
          customerName: "", email: "", phone: "", productType: "",
          description: "", preferredMaterial: "", preferredColor: "",
          budgetMin: "", budgetMax: "", deadline: "",
        });
      } else {
        const data = await res.json();
        toast.error(data.error || "Something went wrong");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="text-amber-600" size={28} />
          </div>
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-stone-900 mb-4">
            Request a Custom Piece
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed">
            Have a vision? Tell us about your dream accessory and our artisans will bring it to life. 
            From custom sizes to unique designs, the possibilities are endless.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-white border border-stone-200 rounded-2xl p-6 lg:p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Your Name *"
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  placeholder="Fatima A."
                />
                <Input
                  label="Email *"
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="fatima@example.com"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Phone"
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 123-4567"
                />
                <div className="space-y-1">
                  <label htmlFor="productType" className="block text-sm font-medium text-stone-700">
                    Product Type *
                  </label>
                  <select
                    id="productType"
                    name="productType"
                    value={formData.productType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2.5 border border-stone-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                  >
                    <option value="">Select type...</option>
                    {productTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-stone-700 mb-1">
                  Design Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-stone-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm resize-none"
                  placeholder="Describe your dream piece in detail... Style, size, colors, special features, inspiration..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Preferred Material"
                  id="preferredMaterial"
                  name="preferredMaterial"
                  value={formData.preferredMaterial}
                  onChange={handleChange}
                  placeholder="e.g., Sterling Silver, Leather"
                />
                <Input
                  label="Preferred Color"
                  id="preferredColor"
                  name="preferredColor"
                  value={formData.preferredColor}
                  onChange={handleChange}
                  placeholder="e.g., Rose Gold, Indigo"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="budgetMin" className="block text-sm font-medium text-stone-700">Budget Range</label>
                  <div className="flex items-center gap-2">
                    <input
                      id="budgetMin"
                      name="budgetMin"
                      type="number"
                      value={formData.budgetMin}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-stone-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                      placeholder="Min $"
                    />
                    <span className="text-stone-400">—</span>
                    <input
                      name="budgetMax"
                      type="number"
                      value={formData.budgetMax}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 border border-stone-200 rounded-lg outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
                      placeholder="Max $"
                    />
                  </div>
                </div>
                <Input
                  label="Desired Deadline"
                  id="deadline"
                  name="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={handleChange}
                />
              </div>

              <Button type="submit" isLoading={loading} size="lg" className="w-full">
                <Send size={18} />
                Submit Request
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6">
              <h3 className="font-semibold text-stone-900 mb-3">How It Works</h3>
              <ol className="space-y-4">
                {[
                  { step: "1", title: "Submit Your Vision", desc: "Tell us about the piece you envision - style, materials, size, and any inspiration." },
                  { step: "2", title: "Artisan Review", desc: "Our master artisans review your request and provide a detailed proposal within 2-3 days." },
                  { step: "3", title: "Collaborate & Refine", desc: "Work directly with the artisan to refine the design, choose materials, and finalize details." },
                  { step: "4", title: "Creation & Delivery", desc: "Your unique piece is handcrafted with love and delivered to your doorstep." },
                ].map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-stone-900">{item.title}</p>
                      <p className="text-xs text-stone-500">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6">
              <h3 className="font-semibold text-stone-900 mb-2">Why Custom?</h3>
              <ul className="space-y-2 text-sm text-stone-600">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">✦</span>
                  One-of-a-kind piece made just for you
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">✦</span>
                  Choose your materials and colors
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">✦</span>
                  Perfect sizing for your measurements
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">✦</span>
                  Direct collaboration with the artisan
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">✦</span>
                  Support traditional craftsmanship
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
