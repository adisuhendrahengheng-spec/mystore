import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold">Mystore</span>
            </div>
            <p className="text-gray-400 max-w-md">
              Your trusted destination for premium fashion and fragrances. 
              Quality products with the best prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/catalog" className="text-gray-400 hover:text-white transition-colors">
                All Products
              </Link>
              <Link href="/catalog?category=baju" className="text-gray-400 hover:text-white transition-colors">
                Baju
              </Link>
              <Link href="/catalog?category=parfume" className="text-gray-400 hover:text-white transition-colors">
                Parfume
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-gray-400">
              <p>Email: hello@mystore.com</p>
              <p>Phone: +62 123 4567 890</p>
              <p>Jakarta, Indonesia</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© 2026 Mystore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}