'use client';

import Link from 'next/link';
import { useAdmin } from '@/context/AdminContext';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Shirt, Flame } from 'lucide-react';

export default function Home() {
  const { products } = useAdmin();
  
  const featuredProducts = products.slice(0, 6);
  const bajuProducts = products.filter(p => p.category === 'baju').slice(0, 3);
  const parfumeProducts = products.filter(p => p.category === 'parfume').slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-purple-50 to-white" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span className="text-sm font-medium text-gray-600">Premium Quality</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-rose-500 via-purple-500 to-rose-500 bg-clip-text text-transparent">
                Style & Scent
              </span>
              <br />
              <span className="text-gray-800">Your Perfect Choice</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-xl">
              Temukan koleksi baju premium dan parfume eksklusif terbaik. 
              Kualitas terjamin, harga terjangkau.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/catalog">
                <Button size="lg" className="bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-lg px-8">
                  Belanja Sekarang
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/catalog?category=baju">
                <Button size="lg" variant="outline" className="text-lg px-8 border-rose-500 text-rose-500 hover:bg-rose-50">
                  <Shirt className="mr-2 w-5 h-5" />
                  Baju
                </Button>
              </Link>
              <Link href="/catalog?category=parfume">
                <Button size="lg" variant="outline" className="text-lg px-8 border-purple-500 text-purple-500 hover:bg-purple-50">
                  <Flame className="mr-2 w-5 h-5" />
                  Parfume
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Baju Category */}
            <Link href="/catalog?category=baju" className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-400 to-rose-600" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=600&fit=crop')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <Shirt className="w-12 h-12 text-white mb-4" />
                <h3 className="text-3xl font-bold text-white mb-2">Koleksi Baju</h3>
                <p className="text-white/80">Premium fashion untuk setiap kesempatan</p>
              </div>
            </Link>
            
            {/* Parfume Category */}
            <Link href="/catalog?category=parfume" className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-purple-600" />
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&h=600&fit=crop')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <Flame className="w-12 h-12 text-white mb-4" />
                <h3 className="text-3xl font-bold text-white mb-2">Koleksi Parfume</h3>
                <p className="text-white/80">Aroma eksklusif untuk kesan memorable</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Produk Pilihan</h2>
            <p className="text-gray-600">Koleksi terbaik dari kategori baju dan parfume</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/catalog">
              <Button variant="outline" size="lg" className="border-rose-500 text-rose-500 hover:bg-rose-50">
                Lihat Semua Produk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-gray-600">Komitmen kami untuk kepuasan pelanggan</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-rose-500" />
              </div>
              <h3 className="font-semibold mb-2">Kualitas Premium</h3>
              <p className="text-gray-600 text-sm">Produk asli dengan kualitas terbaik</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Harga Terjangkau</h3>
              <p className="text-gray-600 text-sm">Kualitas premium dengan harga bersaing</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Pengiriman Cepat</h3>
              <p className="text-gray-600 text-sm">Paket dikirim dalam 24 jam</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Customer Service</h3>
              <p className="text-gray-600 text-sm">Siap membantu 24/7</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}