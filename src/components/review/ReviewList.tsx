"use client";

import { useState } from "react";
import { Star, MessageCircle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { ReviewForm } from "./ReviewForm";

interface Review {
  id: string;
  authorName: string;
  rating: number;
  title: string | null;
  content: string;
  createdAt: Date;
  photos: string[];
  isVerifiedPurchase: boolean;
}

interface ReviewListProps {
  reviews: Review[];
  productId: string;
  productSlug: string;
}

export function ReviewList({ reviews, productId }: ReviewListProps) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-serif font-bold text-stone-900">
          Customer Reviews ({reviews.length})
        </h2>
        <Button onClick={() => setShowForm(true)} size="sm">
          <MessageCircle size={16} />
          Write a Review
        </Button>
      </div>

      {reviews.length === 0 ? (
        <div className="text-center py-12 bg-stone-50 rounded-xl">
          <p className="text-stone-500 mb-2">No reviews yet.</p>
          <p className="text-sm text-stone-400">Be the first to share your experience!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white border border-stone-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-semibold text-sm">
                    {review.authorName.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-stone-900 text-sm">{review.authorName}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={12}
                            className={star <= review.rating ? "fill-amber-400 text-amber-400" : "text-stone-300"}
                          />
                        ))}
                      </div>
                      {review.isVerifiedPurchase && (
                        <span className="text-[10px] text-green-600 font-medium bg-green-50 px-1.5 py-0.5 rounded">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-stone-400">
                  {new Date(review.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              {review.title && (
                <h4 className="font-semibold text-stone-900 mb-1">{review.title}</h4>
              )}
              <p className="text-sm text-stone-600 leading-relaxed">{review.content}</p>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Write a Review">
        <ReviewForm
          productId={productId}
          onSuccess={() => setShowForm(false)}
        />
      </Modal>
    </div>
  );
}
