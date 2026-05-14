import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Prisma } from "@prisma/client";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) return { title: "Category Not Found | Ghalia" };
  return {
    title: `${category.name} | Ghalia`,
    description: category.description,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { slug } = await params;
  const { sort } = await searchParams;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: { children: true },
  });
  if (!category) notFound();

  const categoryIds = [category.id, ...category.children.map((c) => c.id)];

  const orderBy: Prisma.ProductOrderByWithRelationInput = sort === "price-asc" ? { price: "asc" }
    : sort === "price-desc" ? { price: "desc" }
    : { createdAt: "desc" };

  const [products, parentCategory] = await Promise.all([
    prisma.product.findMany({
      where: { categoryId: { in: categoryIds }, isActive: true },
      include: {
        images: { where: { isPrimary: true }, take: 1 },
        artisan: true,
      },
      orderBy,
    }),
    category.parentId
      ? prisma.category.findUnique({ where: { id: category.parentId } })
      : null,
  ]);

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-4">
          <Link href="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          {parentCategory && (
            <>
              <Link href={`/category/${parentCategory.slug}`} className="hover:text-amber-600">
                {parentCategory.name}
              </Link>
              <span>/</span>
            </>
          )}
          <span className="text-stone-900 font-medium">{category.name}</span>
        </nav>

        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-stone-900 mb-2">
          {category.name}
        </h1>
        {category.description && (
          <p className="text-stone-600 max-w-xl mb-8">{category.description}</p>
        )}

        {/* Subcategories */}
        {category.children.length > 0 && (
          <div className="flex gap-3 mb-8 flex-wrap">
            {category.children.map((child) => (
              <Link
                key={child.id}
                href={`/products?category=${child.slug}`}
                className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium hover:bg-amber-50 hover:text-amber-700 transition-colors"
              >
                {child.name}
              </Link>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-stone-500">{products.length} products</p>
          <div className="flex gap-2">
            {["newest", "price-asc", "price-desc"].map((s) => (
              <Link
                key={s}
                href={`/category/${slug}?sort=${s}`}
                className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${
                  sort === s ? "bg-amber-50 text-amber-700 font-medium" : "text-stone-500 hover:bg-stone-50"
                }`}
              >
                {s === "newest" ? "Newest" : s === "price-asc" ? "Price ↑" : "Price ↓"}
              </Link>
            ))}
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-stone-500">No products in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/product/${product.slug}`} className="group">
                <div className="aspect-[3/4] rounded-xl bg-gradient-to-b from-stone-100 to-stone-200 mb-3 overflow-hidden flex items-center justify-center text-stone-400 text-sm">
                  {product.name}
                </div>
                <div>
                  {product.artisan && (
                    <p className="text-xs text-amber-600 font-medium">{product.artisan.name}</p>
                  )}
                  <h3 className="text-sm font-semibold text-stone-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-stone-500 mt-1">{formatPrice(Number(product.price))}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
