"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { toast } from "react-hot-toast";

interface CartItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  quantity: number;
  image: string;
}

interface ProductData {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  isInStock: boolean;
  images: { id: string; cloudinaryPublicId: string; isPrimary: boolean }[];
}

interface AddToCartButtonProps {
  product: ProductData;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [isAdded, setIsAdded] = useState(false);

  const addToCart = () => {
    if (!product.isInStock || product.stock <= 0) {
      toast.error("This item is currently out of stock");
      return;
    }

    const cart: CartItem[] = JSON.parse(localStorage.getItem("ghalia-cart") || "[]");
    const existingIndex = cart.findIndex((item: CartItem) => item.id === product.id);

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: Number(product.price),
        quantity: 1,
        image: product.images[0]?.cloudinaryPublicId || "",
      });
    }

    localStorage.setItem("ghalia-cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("storage"));
    setIsAdded(true);
    toast.success("Added to cart!");

    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <button
      onClick={addToCart}
      disabled={!product.isInStock || product.stock <= 0}
      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-stone-900 text-white font-semibold rounded-xl hover:bg-stone-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
    >
      {isAdded ? (
        <>
          <Check size={20} className="text-green-400" />
          Added to Cart
        </>
      ) : (
        <>
          <ShoppingBag size={20} />
          Add to Cart
        </>
      )}
    </button>
  );
}
