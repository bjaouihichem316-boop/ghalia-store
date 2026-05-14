import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ReviewList } from "@/components/review/ReviewList";
import { Check, Star } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    select: { name: true, seoTitle: true, seoDescription: true, description: true },
  });
  if (!product) return { title: "Product Not Found | Ghalia" };

  return {
    title: product.seoTitle || `${product.name} | Ghalia`,
    description: product.seoDescription || product.description?.slice(0, 160),
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription?.slice(0, 160),
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug, isActive: true },
    include: {
      images: { orderBy: { sortOrder: "asc" } },
      category: true,
      artisan: true,
      reviews: {
        where: { isApproved: true },
        orderBy: { createdAt: "desc" },
        take: 5,
      },
      _count: { select: { reviews: { where: { isApproved: true } } } },
    },
  });

  if (!product) notFound();

  const relatedProducts = await prisma.product.findMany({
    where: {
      categoryId: product.categoryId,
      id: { not: product.id },
      isActive: true,
    },
    include: {
      images: { where: { isPrimary: true }, take: 1 },
    },
    take: 4,
  });

  const avgRating = product.reviews.length > 0
    ? product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length
    : 0;

  const categoryPath = await getCategoryPath(product.category);

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-amber-600">Products</Link>
          <span>/</span>
          {categoryPath.map((cat) => (
            <span key={cat.id}>
              <Link href={`/products?category=${cat.slug}`} className="hover:text-amber-600">{cat.name}</Link>
              <span className="ml-2">/</span>
            </span>
          ))}
          <span className="text-stone-900">{product.name}</span>
        </nav>

        {/* Product Main */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Gallery */}
          <ProductImageGallery images={product.images} productName={product.name} />

          {/* Product Info */}
          <div className="lg:pt-4">
            {product.artisan && (
              <Link
                href={`/artisan/${product.artisan.slug}`}
                className="text-sm text-amber-600 font-medium hover:text-amber-700 transition-colors"
              >
                By {product.artisan.name}
              </Link>
            )}

            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mt-2 mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            {product._count.reviews > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      className={star <= Math.round(avgRating) ? "fill-amber-400 text-amber-400" : "text-stone-300"}
                    />
                  ))}
                </div>
                <span className="text-sm text-stone-500">
                  {avgRating.toFixed(1)} ({product._count.reviews} {product._count.reviews === 1 ? "review" : "reviews"})
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-stone-900">
                {formatPrice(Number(product.price))}
              </span>
              {product.comparePrice && (
                <span className="text-xl text-stone-400 line-through">
                  {formatPrice(Number(product.comparePrice))}
                </span>
              )}
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2 mb-6">
              {product.isInStock && product.stock > 0 ? (
                <span className="flex items-center gap-1 text-sm text-green-600">
                  <Check size={16} />
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-sm text-red-500">Out of Stock</span>
              )}
            </div>

            {/* Description */}
            <p className="text-stone-600 leading-relaxed mb-8">
              {product.shortDescription}
            </p>

            {/* Product Details */}
            <div className="space-y-3 mb-8">
              {product.material && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-stone-500 w-24">Material:</span>
                  <span className="text-stone-900 font-medium">{product.material}</span>
                </div>
              )}
              {product.dimensions && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-stone-500 w-24">Dimensions:</span>
                  <span className="text-stone-900 font-medium">{product.dimensions}</span>
                </div>
              )}
              {product.colorOptions.length > 0 && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-stone-500 w-24">Colors:</span>
                  <div className="flex gap-2 flex-wrap">
                    {product.colorOptions.map((color) => (
                      <span key={color} className="px-3 py-1 bg-stone-100 rounded-full text-xs text-stone-700">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Add to Cart */}
            <AddToCartButton product={{ id: product.id, name: product.name, slug: product.slug, price: Number(product.price), stock: product.stock, isInStock: product.isInStock, images: product.images }} />

            {/* SKU */}
            {product.sku && (
              <p className="text-xs text-stone-400 mt-4">SKU: {product.sku}</p>
            )}
          </div>
        </div>

        {/* Full Description */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">About This Piece</h2>
          <div className="text-stone-600 leading-relaxed space-y-4 whitespace-pre-line">
            {product.description}
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-16">
          <ReviewList
            reviews={product.reviews}
            productId={product.id}
            productSlug={product.slug}
          />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6">
              You May Also Love
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {relatedProducts.map((rp) => (
                <Link key={rp.id} href={`/product/${rp.slug}`} className="group">
                  <div className="aspect-[3/4] rounded-xl bg-stone-100 mb-3 overflow-hidden flex items-center justify-center text-stone-400 text-sm">
                    {rp.name}
                  </div>
                  <h3 className="text-sm font-semibold text-stone-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                    {rp.name}
                  </h3>
                  <p className="text-sm text-stone-500 mt-1">
                    {formatPrice(Number(rp.price))}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

async function getCategoryPath(category: { id: string; slug: string; name: string; parentId: string | null }) {
  const path: { id: string; slug: string; name: string }[] = [];
  const current = category;
  path.unshift({ id: current.id, slug: current.slug, name: current.name });

  if (current.parentId) {
    const parent = await prisma.category.findUnique({ where: { id: current.parentId } });
    if (parent) {
      path.unshift({ id: parent.id, slug: parent.slug, name: parent.name });
    }
  }
  return path;
}
