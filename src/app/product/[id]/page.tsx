'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useAdmin } from '@/context/AdminContext';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ShoppingCart, Check } from 'lucide-react';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params);
  const { products } = useAdmin();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Link href="/catalog">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Katalog
          </Button>
        </Link>
      </div>

      {/* Product Detail */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-lg">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            <Badge className="absolute top-4 left-4 bg-white/90 text-gray-700 hover:bg-white text-base px-3 py-1">
              {product.category === 'baju' ? '👕 Baju' : '✨ Parfume'}
            </Badge>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            
            <p className="text-3xl font-bold text-rose-500 mb-6">
              {formatPrice(product.price)}
            </p>

            <Card className="mb-6">
              <CardContent className="p-6">
                <h2 className="font-semibold mb-3">Deskripsi Produk</h2>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </CardContent>
            </Card>

            {/* Features */}
            <div className="mb-8">
              <h3 className="font-semibold mb-4">Keunggulan:</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Kualitas premium terjamin</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Barang 100% original</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Garansi kualitas</span>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span className="text-gray-600">Pengiriman cepat</span>
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <Button
              size="lg"
              onClick={() => addToCart(product)}
              className="w-full lg:w-auto bg-gradient-to-r from-rose-500 to-purple-600 hover:from-rose-600 hover:to-purple-700 text-lg px-8 py-6"
            >
              <ShoppingCart className="mr-2 w-5 h-5" />
              Tambah ke Keranjang
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}