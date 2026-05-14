import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function PinterestIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21l4-4" />
      <path d="M10 13l-2.14-1.14A2.5 2.5 0 0 1 8.5 7.28V7a3 3 0 0 1 6 0v.28a2.5 2.5 0 0 1 .64 4.58L13 13" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/">
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Ghalia</h3>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Celebrating the art of handmade craftsmanship. Each piece tells a story of tradition, 
              patience, and the skilled hands that shaped it.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors" aria-label="Instagram">
                <InstagramIcon size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors" aria-label="Facebook">
                <FacebookIcon size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-amber-400 transition-colors" aria-label="Pinterest">
                <PinterestIcon size={20} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><Link href="/category/jewelry" className="text-sm hover:text-amber-400 transition-colors">Jewelry</Link></li>
              <li><Link href="/category/bags" className="text-sm hover:text-amber-400 transition-colors">Bags</Link></li>
              <li><Link href="/category/scarves" className="text-sm hover:text-amber-400 transition-colors">Scarves</Link></li>
              <li><Link href="/category/leather-goods" className="text-sm hover:text-amber-400 transition-colors">Leather Goods</Link></li>
              <li><Link href="/products" className="text-sm hover:text-amber-400 transition-colors">All Products</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Info</h4>
            <ul className="space-y-3">
              <li><Link href="/artisans" className="text-sm hover:text-amber-400 transition-colors">Our Artisans</Link></li>
              <li><Link href="/custom-order" className="text-sm hover:text-amber-400 transition-colors">Custom Orders</Link></li>
              <li><Link href="/about" className="text-sm hover:text-amber-400 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-amber-400 transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-sm hover:text-amber-400 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact/Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-4">Stay Connected</h4>
            <p className="text-sm text-stone-400 mb-4">
              Subscribe for early access to new collections and artisan stories.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 bg-stone-800 border border-stone-700 rounded-lg text-sm text-white placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors"
              >
                <Mail size={16} />
              </button>
            </form>
            <div className="mt-6 space-y-2 text-sm text-stone-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                <span>Fez, Morocco</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-stone-500">
            &copy; {new Date().getFullYear()} Ghalia. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-stone-500">
            <Link href="/privacy" className="hover:text-stone-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-300 transition-colors">Terms of Service</Link>
            <Link href="/shipping" className="hover:text-stone-300 transition-colors">Shipping &amp; Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
