import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function CartSuccessPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="max-w-lg mx-auto px-4 text-center py-20">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="text-green-600" size={36} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-stone-900 mb-3">
          Order Confirmed!
        </h1>
        <p className="text-stone-600 mb-2">
          Thank you for your order. You&apos;ll receive a confirmation email shortly.
        </p>
        <p className="text-sm text-stone-400 mb-8">
          Your handcrafted piece will be carefully prepared and shipped within 5-10 business days.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/products"
            className="px-6 py-3 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-700 transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="px-6 py-3 bg-white text-stone-700 font-medium rounded-xl border border-stone-200 hover:bg-stone-50 transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
