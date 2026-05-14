import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { MapPin, Quote, Award } from "lucide-react";

interface ArtisanPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArtisanPageProps) {
  const { slug } = await params;
  const artisan = await prisma.artisan.findUnique({ where: { slug } });
  if (!artisan) return { title: "Artisan Not Found | Ghalia" };
  return {
    title: `${artisan.name} - Artisan | Ghalia`,
    description: artisan.bio.slice(0, 160),
  };
}

export default async function ArtisanPage({ params }: ArtisanPageProps) {
  const { slug } = await params;
  const artisan = await prisma.artisan.findUnique({
    where: { slug },
    include: {
      processSteps: { orderBy: { stepOrder: "asc" } },
      socialLinks: true,
      products: {
        where: { isActive: true },
        include: {
          images: { where: { isPrimary: true }, take: 1 },
          category: true,
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!artisan) notFound();

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8">
          <Link href="/" className="hover:text-amber-600">Home</Link>
          <span>/</span>
          <Link href="/artisans" className="hover:text-amber-600">Artisans</Link>
          <span>/</span>
          <span className="text-stone-900">{artisan.name}</span>
        </nav>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-16">
          <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center text-stone-400">
            {artisan.name}
          </div>
          <div className="lg:pt-8">
            {artisan.featured && (
              <span className="text-xs font-medium text-amber-600 uppercase tracking-wider mb-2 block">
                Featured Artisan
              </span>
            )}
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-stone-900 mb-2">
              {artisan.name}
            </h1>
            <p className="text-xl text-amber-600 font-medium mb-6">{artisan.title}</p>

            <div className="flex items-center gap-4 flex-wrap text-sm text-stone-500 mb-8">
              {artisan.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  {artisan.location}
                </span>
              )}
              {artisan.yearsExp && (
                <span className="flex items-center gap-1.5">
                  <Award size={16} />
                  {artisan.yearsExp} years of mastery
                </span>
              )}
            </div>

            <p className="text-stone-600 leading-relaxed text-lg mb-8">{artisan.bio}</p>

            <div className="flex flex-wrap gap-2 mb-8">
              {artisan.craftTags.map((tag) => (
                <span key={tag} className="px-4 py-1.5 bg-stone-100 text-stone-600 rounded-full text-sm">
                  {tag.replace(/-/g, " ")}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8 border-t border-stone-200">
              <div>
                <p className="text-2xl font-bold text-stone-900">{artisan.yearsExp}+</p>
                <p className="text-xs text-stone-500">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-stone-900">{artisan.products.length}</p>
                <p className="text-xs text-stone-500">Available Pieces</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-stone-900">{artisan.processSteps.length}</p>
                <p className="text-xs text-stone-500">Craft Stages</p>
              </div>
            </div>
          </div>
        </div>

        {/* The Story */}
        <div className="max-w-3xl mb-20">
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6">The Story</h2>
          <div className="text-stone-600 leading-relaxed space-y-4 whitespace-pre-line text-lg">
            {artisan.story}
          </div>
          {artisan.quote && (
            <div className="mt-8 bg-amber-50 rounded-xl p-8 relative">
              <Quote className="text-amber-300 absolute top-6 left-6" size={32} />
              <p className="text-xl text-stone-700 italic pl-10 font-serif">
                &ldquo;{artisan.quote}&rdquo;
              </p>
              <p className="text-sm text-stone-500 mt-3 pl-10">— {artisan.name}</p>
            </div>
          )}
        </div>

        {/* Process Steps */}
        {artisan.processSteps.length > 0 && (
          <div className="mb-20">
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-10 text-center">
              The Craft Process
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {artisan.processSteps.map((step, index) => (
                <div key={step.id} className="relative">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-amber-600">{index + 1}</span>
                    </div>
                    <h3 className="font-semibold text-stone-900 mb-2">{step.title}</h3>
                    <p className="text-sm text-stone-500 leading-relaxed">{step.description}</p>
                  </div>
                  {index < artisan.processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[calc(80%)] h-px border-t-2 border-dashed border-stone-200" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Products */}
        {artisan.products.length > 0 && (
          <div>
            <h2 className="text-3xl font-serif font-bold text-stone-900 mb-8">
              Pieces by {artisan.name.split(" ")[0]}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {artisan.products.map((product) => (
                <Link key={product.id} href={`/product/${product.slug}`} className="group">
                  <div className="aspect-[3/4] rounded-xl bg-gradient-to-b from-stone-100 to-stone-200 mb-3 overflow-hidden flex items-center justify-center text-stone-400 text-sm">
                    {product.name}
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">{product.category.name}</p>
                    <h3 className="text-sm font-semibold text-stone-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-stone-500 mt-1">{formatPrice(Number(product.price))}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Craftsmanship CTA */}
        {artisan.socialLinks.length > 0 && (
          <div className="mt-12 p-8 bg-stone-50 rounded-xl text-center">
            <p className="text-stone-600 mb-4">Follow {artisan.name.split(" ")[0]}&apos;s journey</p>
            <div className="flex items-center justify-center gap-4">
              {artisan.socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm font-medium text-stone-700 hover:border-amber-300 hover:text-amber-600 transition-colors"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
