import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { MapPin, Quote } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ArtisansPage() {
  const artisans = await prisma.artisan.findMany({
    orderBy: { featured: "desc" },
  });

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-stone-900 mb-4">
            Meet Our Artisans
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed">
            Behind every piece is a story. Our artisans are masters of their craft, 
            preserving centuries-old techniques while creating contemporary treasures.
          </p>
        </div>

        {/* Artisans Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artisans.map((artisan) => (
            <Link
              key={artisan.id}
              href={`/artisan/${artisan.slug}`}
              className="group bg-white border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Avatar */}
              <div className="aspect-[4/3] bg-stone-100 flex items-center justify-center relative overflow-hidden">
                {artisan.avatarImage ? (
                  <div className="w-full h-full bg-stone-200" />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-20 h-20 rounded-full bg-stone-200 mx-auto mb-3 flex items-center justify-center">
                      <span className="text-2xl font-serif text-stone-500">
                        {artisan.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                )}
                {artisan.featured && (
                  <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded-full">
                    Featured
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-600 transition-colors">
                  {artisan.name}
                </h3>
                {artisan.title && (
                  <p className="text-sm text-amber-600 font-medium mt-0.5">
                    {artisan.title}
                  </p>
                )}
                {artisan.location && (
                  <div className="flex items-center gap-1 text-xs text-stone-400 mt-2">
                    <MapPin size={12} />
                    {artisan.location}
                  </div>
                )}
                {artisan.craftTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {artisan.craftTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-stone-100 text-stone-600 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {artisan.quote && (
                  <div className="mt-3 pt-3 border-t border-stone-100">
                    <p className="text-xs text-stone-500 italic leading-relaxed line-clamp-2">
                      <Quote size={10} className="inline text-stone-300 mr-1" />
                      {artisan.quote}
                    </p>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
