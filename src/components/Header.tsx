'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-rose-500 to-purple-600 bg-clip-text text-transparent">
              Mystore
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              href="/catalog" 
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Catalog
            </Link>
            <Link 
              href="/catalog?category=baju" 
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Baju
            </Link>
            <Link 
              href="/catalog?category=parfume" 
              className="text-gray-700 hover:text-rose-500 transition-colors font-medium"
            >
              Parfume
            </Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-rose-500 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/catalog" 
                className="text-gray-700 hover:text-rose-500 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Catalog
              </Link>
              <Link 
                href="/catalog?category=baju" 
                className="text-gray-700 hover:text-rose-500 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Baju
              </Link>
              <Link 
                href="/catalog?category=parfume" 
                className="text-gray-700 hover:text-rose-500 transition-colors font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Parfume
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}