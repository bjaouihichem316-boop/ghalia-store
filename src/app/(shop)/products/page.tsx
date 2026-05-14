import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { ArrowRight, Filter } from "lucide-react";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; sort?: string }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category: categorySlug, sort } = await searchParams;

  const where: Record<string, unknown> = { isActive: true };
  if (categorySlug) {
    const category = await prisma.category.findUnique({
      where: { slug: categorySlug },
      include: { children: true },
    });
    if (category) {
      const childIds = category.children.map((c) => c.id);
      where.categoryId = { in: [category.id, ...childIds] };
    }
  }

  const orderBy: Record<string, unknown> = sort === "price-asc"
    ? { price: "asc" }
    : sort === "price-desc"
    ? { price: "desc" }
    : sort === "newest"
    ? { createdAt: "desc" }
    : { createdAt: "desc" };

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        images: { where: { isPrimary: true }, take: 1 },
        category: true,
        artisan: true,
      },
      orderBy,
    }),
    prisma.category.findMany({
      where: { parentId: null },
      include: { children: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  const currentCategory = categorySlug
    ? categories.find((c) => c.slug === categorySlug) || 
      categories.flatMap(c => c.children).find(c => c.slug === categorySlug)
    : null;

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8">
          <Link href="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          <span className="text-stone-900 font-medium">
            {currentCategory ? currentCategory.name : "All Products"}
          </span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center justify-between lg:mb-6">
                <h2 className="text-lg font-semibold text-stone-900 flex items-center gap-2">
                  <Filter size={18} />
                  Categories
                </h2>
              </div>
              <nav className="space-y-1">
                <Link
                  href="/products"
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                    !categorySlug ? "bg-amber-50 text-amber-700 font-medium" : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                  }`}
                >
                  All Products
                </Link>
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <Link
                      href={`/products?category=${cat.slug}`}
                      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                        categorySlug === cat.slug ? "bg-amber-50 text-amber-700 font-medium" : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                      }`}
                    >
                      {cat.name}
                    </Link>
                    {cat.children.length > 0 && (
                      <div className="ml-4 space-y-0.5 mt-0.5">
                        {cat.children.map((child) => (
                          <Link
                            key={child.id}
                            href={`/products?category=${child.slug}`}
                            className={`block px-3 py-1.5 rounded-lg text-sm transition-colors ${
                              categorySlug === child.slug ? "bg-amber-50 text-amber-700 font-medium" : "text-stone-500 hover:text-stone-900 hover:bg-stone-50"
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Sort */}
              <div className="mt-8 pt-8 border-t border-stone-200">
                <h3 className="text-sm font-semibold text-stone-900 mb-3">Sort By</h3>
                <div className="space-y-2">
                  {[
                    { value: "newest", label: "Newest First" },
                    { value: "price-asc", label: "Price: Low to High" },
                    { value: "price-desc", label: "Price: High to Low" },
                  ].map((option) => (
                    <Link
                      key={option.value}
                      href={`/products${categorySlug ? `?category=${categorySlug}&` : "?"}sort=${option.value}`}
                      className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                        sort === option.value ? "bg-amber-50 text-amber-700 font-medium" : "text-stone-600 hover:text-stone-900 hover:bg-stone-50"
                      }`}
                    >
                      {option.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-stone-500">
                Showing {products.length} {products.length === 1 ? "product" : "products"}
              </p>
            </div>

            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-stone-500 mb-4">No products found in this category.</p>
                <Link
                  href="/products"
                  className="text-amber-600 font-medium hover:text-amber-700 inline-flex items-center gap-2"
                >
                  View all products <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {products.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group"
                  >
                    <div className="aspect-[3/4] rounded-xl bg-gradient-to-b from-stone-100 to-stone-200 mb-3 overflow-hidden relative">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {!product.isInStock && (
                        <div className="absolute top-3 left-3 px-2 py-1 bg-stone-900/80 text-white text-xs rounded-md">
                          Out of Stock
                        </div>
                      )}
                      {product.comparePrice && (
                        <div className="absolute top-3 right-3 px-2 py-1 bg-red-500 text-white text-xs rounded-md font-medium">
                          Sale
                        </div>
                      )}
                      <div className="w-full h-full flex items-center justify-center text-stone-400 text-sm p-4 text-center">
                        {product.name}
                      </div>
                    </div>
                    <div>
                      {product.artisan && (
                        <p className="text-xs text-amber-600 font-medium mb-0.5">
                          {product.artisan.name}
                        </p>
                      )}
                      <h3 className="text-sm font-semibold text-stone-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-sm font-medium text-stone-900">
                          {formatPrice(Number(product.price))}
                        </span>
                        {product.comparePrice && (
                          <span className="text-sm text-stone-400 line-through">
                            {formatPrice(Number(product.comparePrice))}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
