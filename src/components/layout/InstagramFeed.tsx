import Link from "next/link";
import { prisma } from "@/lib/prisma";

function InstagramIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export async function InstagramFeed() {
  const posts = await prisma.instagramPost.findMany({
    where: { isActive: true },
    orderBy: { timestamp: "desc" },
    take: 6,
  });

  if (posts.length === 0) return null;

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <InstagramIcon size={24} className="text-amber-600" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mb-3">
            Follow Our Journey
          </h2>
          <p className="text-stone-500">
            Behind-the-scenes, artisan stories, and new arrivals on Instagram.
          </p>
          <Link
            href="https://instagram.com/ghalia"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-amber-600 font-medium text-sm mt-2 hover:text-amber-700 transition-colors"
          >
            @ghalia
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 lg:gap-4">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-xl overflow-hidden bg-stone-100"
            >
              <div className="w-full h-full bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center text-stone-400 text-xs text-center p-2">
                Instagram Post
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <InstagramIcon size={24} className="text-white" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
