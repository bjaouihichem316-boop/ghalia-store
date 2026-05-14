import { prisma } from "@/lib/prisma";
import { Check, X } from "lucide-react";

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });

  const pendingReviews = reviews.filter(r => !r.isApproved);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Reviews</h1>
        <p className="text-stone-500">{pendingReviews.length} pending approval</p>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className={`bg-white rounded-xl border p-6 ${!review.isApproved ? 'border-amber-200 bg-amber-50/30' : 'border-stone-200'}`}>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-stone-900">{review.authorName}</span>
                  <span className="text-xs text-stone-400">&bull;</span>
                  <span className="text-xs text-stone-400">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[1,2,3,4,5].map(s => (
                      <span key={s} className={`text-sm ${s <= review.rating ? 'text-amber-400' : 'text-stone-200'}`}>&#9733;</span>
                    ))}
                  </div>
                  {review.title && <span className="text-sm font-medium text-stone-700">&mdash; {review.title}</span>}
                </div>
                <p className="text-sm text-stone-600">{review.content}</p>
                <p className="text-xs text-stone-400 mt-2">Product: {review.product.name}</p>
              </div>
              {!review.isApproved && (
                <div className="flex items-center gap-2 flex-shrink-0 ml-4">
                  <form action={`/api/admin/reviews/${review.id}/approve`} method="POST">
                    <button className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors">
                      <Check size={16} />
                    </button>
                  </form>
                  <form action={`/api/admin/reviews/${review.id}/reject`} method="POST">
                    <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                      <X size={16} />
                    </button>
                  </form>
                </div>
              )}
              {review.isApproved && (
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex-shrink-0 ml-4">Approved</span>
              )}
            </div>
          </div>
        ))}
        {reviews.length === 0 && (
          <p className="text-center text-stone-400 py-12">No reviews yet.</p>
        )}
      </div>
    </div>
  );
}
