'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shirt, Flame, Grid3X3 } from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const { products } = useAdmin();
  
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryParam || 'all'
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold mb-2">Katalog Produk</h1>
          <p className="text-gray-600">
            Temukan koleksi lengkap baju dan parfume premium kami
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="bg-gray-100">
              <TabsTrigger value="all" className="gap-2">
                <Grid3X3 className="w-4 h-4" />
                Semua
              </TabsTrigger>
              <TabsTrigger value="baju" className="gap-2">
                <Shirt className="w-4 h-4" />
                Baju
              </TabsTrigger>
              <TabsTrigger value="parfume" className="gap-2">
                <Flame className="w-4 h-4" />
                Parfume
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <p className="text-gray-600">
            Menampilkan <span className="font-semibold">{filteredProducts.length}</span> produk
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Produk tidak ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    }>
      <CatalogContent />
    </Suspense>
  );
}