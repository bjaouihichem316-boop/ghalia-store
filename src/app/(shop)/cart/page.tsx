"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Trash2, ShoppingBag, ArrowLeft, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";

interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string;
}

function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("ghalia-cart") || "[]");
  } catch {
    return [];
  }
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadCartFromStorage);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    const handleStorage = () => {
      setCartItems(loadCartFromStorage());
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const updateCart = (newItems: CartItem[]) => {
    setCartItems(newItems);
    localStorage.setItem("ghalia-cart", JSON.stringify(newItems));
    window.dispatchEvent(new Event("storage"));
  };

  const updateQuantity = (id: string, delta: number) => {
    const newItems = cartItems.map((item) => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    });
    updateCart(newItems);
  };

  const removeItem = (id: string) => {
    const newItems = cartItems.filter((item) => item.id !== id);
    updateCart(newItems);
    toast.success("Item removed from cart");
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 200 ? 0 : 25;
  const total = subtotal + shipping;

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cartItems }),
      });
      if (!res.ok) throw new Error("Checkout failed");
      const { url } = await res.json();
      window.location.href = url;
    } catch {
      toast.error("Checkout failed. Please try again.");
      setIsCheckingOut(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 text-center py-20">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="text-stone-400" size={32} />
          </div>
          <h1 className="text-2xl font-serif font-bold text-stone-900 mb-3">Your Cart is Empty</h1>
          <p className="text-stone-500 mb-8">Discover our collection of handcrafted accessories.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-700 transition-colors"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-serif font-bold text-stone-900">Shopping Cart</h1>
            <p className="text-stone-500">{cartItems.length} {cartItems.length === 1 ? "item" : "items"}</p>
          </div>
          <Link href="/products" className="text-sm text-amber-600 hover:text-amber-700 font-medium">
            Continue Shopping
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white border border-stone-200 rounded-xl p-4 flex gap-4">
                <div className="w-24 h-24 rounded-xl bg-stone-100 flex-shrink-0 flex items-center justify-center text-xs text-stone-400">
                  {item.name}
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.slug}`} className="font-medium text-stone-900 hover:text-amber-600 transition-colors line-clamp-1">
                    {item.name}
                  </Link>
                  <p className="text-sm text-stone-500 mt-1">${item.price.toLocaleString()}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-stone-200 rounded-lg">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-stone-50 text-stone-500" disabled={item.quantity <= 1}>
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-sm font-medium text-stone-900 min-w-[2rem] text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-stone-50 text-stone-500">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="p-2 text-stone-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-semibold text-stone-900">${(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-stone-200 rounded-xl p-6 sticky top-28">
              <h2 className="text-lg font-semibold text-stone-900 mb-4">Order Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Subtotal</span>
                  <span className="text-stone-900">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Shipping</span>
                  <span className="text-stone-900">{shipping === 0 ? <span className="text-green-600">Free</span> : `$${shipping}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-stone-400">Free shipping on orders over $200</p>
                )}
                <div className="border-t border-stone-200 pt-3 flex justify-between font-semibold">
                  <span className="text-stone-900">Total</span>
                  <span className="text-stone-900 text-lg">${total.toLocaleString()}</span>
                </div>
              </div>
              <Button onClick={handleCheckout} isLoading={isCheckingOut} className="w-full mt-6" size="lg">
                Proceed to Checkout
              </Button>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-stone-400">
                <svg className="w-8 h-auto" viewBox="0 0 38 24" fill="none">
                  <rect x="1" y="1" width="36" height="22" rx="2" fill="white" stroke="#E5E7EB" />
                  <text x="4" y="16" fontSize="8" fill="#9CA3AF" fontFamily="system-ui">Visa</text>
                </svg>
                <svg className="w-8 h-auto" viewBox="0 0 38 24" fill="none">
                  <rect x="1" y="1" width="36" height="22" rx="2" fill="white" stroke="#E5E7EB" />
                  <text x="2" y="16" fontSize="7" fill="#9CA3AF" fontFamily="system-ui">MC</text>
                </svg>
                <span className="text-stone-300 mx-1">|</span>
                <span>Secure checkout via Stripe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
