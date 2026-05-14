import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { NewsletterSection } from "@/components/layout/NewsletterSection";
import { InstagramFeed } from "@/components/layout/InstagramFeed";
import { ArrowRight, Sparkles, Shield, Truck, Heart } from "lucide-react";


export const dynamic = "force-dynamic";

async function getFeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    include: {
      images: { where: { isPrimary: true }, take: 1 },
      category: true,
      artisan: true,
    },
    take: 4,
    orderBy: { createdAt: "desc" },
  });
  return products;
}

async function getCategories() {
  return prisma.category.findMany({
    where: { parentId: null },
    include: {
      _count: { select: { products: true } },
    },
    orderBy: { sortOrder: "asc" },
  });
}

export default async function HomePage() {
  const [featuredProducts, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-b from-amber-50 via-stone-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-100/30 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              Handcrafted with Love
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-900 leading-tight mb-6">
              Where Tradition
              <br />
              <span className="text-amber-600">Meets Elegance</span>
            </h1>
            <p className="text-lg lg:text-xl text-stone-600 max-w-xl mb-10 leading-relaxed">
              Discover exquisitely handcrafted accessories made by master artisans. 
              Each piece is a testament to generations of skill and a love for beautiful things.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-amber-600 text-white font-semibold rounded-xl hover:bg-amber-700 transition-all shadow-lg shadow-amber-200 hover:shadow-xl active:scale-[0.98]"
              >
                Explore Collection
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/artisans"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-stone-800 font-semibold rounded-xl border border-stone-200 hover:border-amber-300 hover:bg-amber-50 transition-all"
              >
                Meet Our Artisans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-white border-y border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Shield size={22} />, title: "Authentic Craftsmanship", desc: "Every piece verified" },
              { icon: <Truck size={22} />, title: "Free Shipping", desc: "On orders over $200" },
              { icon: <Heart size={22} />, title: "Ethically Made", desc: "Supporting artisans" },
              { icon: <Sparkles size={22} />, title: "Lifetime Care", desc: "Repair & maintenance" },
            ].map((feature) => (
              <div key={feature.title} className="flex items-center gap-3">
                <div className="text-amber-600 flex-shrink-0">{feature.icon}</div>
                <div>
                  <p className="text-sm font-semibold text-stone-900">{feature.title}</p>
                  <p className="text-xs text-stone-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-stone-600 max-w-xl mx-auto">
              From delicate jewelry to hand-stitched leather goods, find your perfect piece.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-stone-100"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <h3 className="text-xl font-serif font-bold text-white mb-1 group-hover:translate-y-[-2px] transition-transform">
                    {cat.name}
                  </h3>
                  <p className="text-white/70 text-sm">
                    {cat._count.products} {cat._count.products === 1 ? "piece" : "pieces"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 lg:py-28 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mb-4">
                Featured Pieces
              </h2>
              <p className="text-stone-600 max-w-lg">
                Curated selections from our master artisans&apos; latest collections.
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-2 text-amber-600 font-medium hover:text-amber-700 transition-colors"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group"
              >
                <div className="aspect-[3/4] rounded-xl bg-stone-200 mb-4 overflow-hidden">
                  <div className="w-full h-full bg-stone-200 flex items-center justify-center text-stone-400">
                    {/* Product image placeholder - will use Cloudinary later */}
                    <span className="text-sm">{product.name}</span>
                  </div>
                </div>
                <div>
                  {product.artisan && (
                    <p className="text-xs text-amber-600 font-medium mb-1">{product.artisan.name}</p>
                  )}
                  <h3 className="text-sm font-semibold text-stone-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-stone-500 mt-1">
                    ${Number(product.price).toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-amber-600 font-medium"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-square rounded-2xl bg-stone-100 flex items-center justify-center">
              <span className="text-stone-400">Artisan Workshop Photo</span>
            </div>
            <div className="lg:pl-8">
              <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mt-3 mb-6">
                Crafting Beauty, Preserving Heritage
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Ghalia was born from a simple belief: that the things we wear and carry 
                  should be made with intention, by skilled hands that take pride in their work.
                </p>
                <p>
                  We partner directly with master artisans across North Africa, ensuring 
                  traditional craft techniques are preserved and celebrated. Every purchase 
                  supports artisan communities and keeps ancient skills alive.
                </p>
              </div>
              <Link
                href="/artisans"
                className="inline-flex items-center gap-2 mt-8 text-amber-600 font-medium hover:text-amber-700 transition-colors"
              >
                Meet Our Artisans <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-20 lg:py-28 bg-gradient-to-r from-stone-900 to-stone-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold mb-4">
            Dream It, We&apos;ll Create It
          </h2>
          <p className="text-stone-300 max-w-lg mx-auto mb-8 text-lg">
            Have a vision for something unique? Work directly with our artisans 
            to create a one-of-a-kind piece made just for you.
          </p>
          <Link
            href="/custom-order"
            className="inline-flex items-center gap-2 px-8 py-4 bg-amber-600 text-white font-semibold rounded-xl hover:bg-amber-700 transition-all shadow-lg shadow-amber-900/20"
          >
            Request Custom Order <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Instagram Feed */}
      <InstagramFeed />

      {/* Newsletter */}
      <NewsletterSection />
    </>
  );
}
