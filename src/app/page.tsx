'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, ChevronRight, Droplets, Leaf, Heart, Award, Clock, Truck, Shield, Star, Users, TrendingUp, Package } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [activeTab, setActiveTab] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "Fresh Orange",
      category: "Juice",
      price: "Rp 8.000",
      description: "Perasan jeruk segar pilihan tanpa pengawet",
      image: "🍊",
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "Green Tea Honey",
      category: "Tea",
      price: "Rp 10.000",
      description: "Teh hijau alami dengan madu murni",
      image: "🍵",
      badge: "Healthy"
    },
    {
      id: 3,
      name: "Strawberry Milk",
      category: "Dairy",
      price: "Rp 12.000",
      description: "Susu segar dengan stroberi pilihan",
      image: "🍓",
      badge: "Premium"
    },
    {
      id: 4,
      name: "Lemon Mint",
      category: "Fresh Drink",
      price: "Rp 9.000",
      description: "Segarnya lemon dengan daun mint",
      image: "🍋",
      badge: "Refreshing"
    },
    {
      id: 5,
      name: "Chocolate Smoothie",
      category: "Smoothie",
      price: "Rp 15.000",
      description: "Smoothie cokelat creamy yang lezat",
      image: "🍫",
      badge: "Favorite"
    },
    {
      id: 6,
      name: "Coconut Water",
      category: "Natural",
      price: "Rp 7.000",
      description: "Air kelapa murni dari pilihan terbaik",
      image: "🥥",
      badge: "Natural"
    }
  ];

  const testimonials = [
    {
      name: "Andi Wijaya",
      role: "Pelanggan Setia",
      content: "Minumannya selalu segar dan berkualitas. Pelayanan sangat memuaskan!",
      rating: 5
    },
    {
      name: "Siti Nurhaliza",
      role: "Reseller",
      content: "Produk SONYA DWI KANIA selalu laris di toko saya. Kualitas terjamin!",
      rating: 5
    },
    {
      name: "Budi Santoso",
      role: "Partner Bisnis",
      content: "Mitra yang dapat diandalkan. Produk konsisten dan pengiriman tepat waktu.",
      rating: 5
    }
  ];

  const achievements = [
    { icon: <Users className="w-8 h-8" />, title: "10,000+", description: "Pelanggan Puas" },
    { icon: <Package className="w-8 h-8" />, title: "50+", description: "Variasi Produk" },
    { icon: <Award className="w-8 h-8" />, title: "5+ Tahun", description: "Pengalaman" },
    { icon: <TrendingUp className="w-8 h-8" />, title: "98%", description: "Kepuasan Pelanggan" }
  ];

  const features = [
    { icon: <Droplets className="w-6 h-6" />, title: "Bahan Berkualitas", description: "Hanya menggunakan bahan segar pilihan" },
    { icon: <Leaf className="w-6 h-6" />, title: "100% Alami", description: "Tanpa pengawet dan bahan kimia berbahaya" },
    { icon: <Heart className="w-6 h-6" />, title: "Dibuat dengan Cinta", description: "Setiap produk dibuat dengan perhatian khusus" },
    { icon: <Clock className="w-6 h-6" />, title: "Fresh Setiap Hari", description: "Produk selalu baru setiap harinya" },
    { icon: <Truck className="w-6 h-6" />, title: "Pengiriman Cepat", description: "Pesanan sampai tepat waktu" },
    { icon: <Shield className="w-6 h-6" />, title: "Kualitas Terjamin", description: "Standar kualitas tinggi setiap produk" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-green-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <img src="/logo-full.svg" alt="SONYA DWI KANIA Logo" className="w-10 h-10 rounded-full" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                SONYA DWI KANIA
              </h1>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className={`font-medium transition-colors ${activeTab === 'home' ? 'text-orange-600' : 'text-gray-600 hover:text-orange-600'}`}>Beranda</Link>
              <Link href="/about" className={`font-medium transition-colors ${activeTab === 'about' ? 'text-orange-600' : 'text-gray-600 hover:text-orange-600'}`}>Tentang</Link>
              <button onClick={() => setActiveTab('products')} className={`font-medium transition-colors ${activeTab === 'products' ? 'text-orange-600' : 'text-gray-600 hover:text-orange-600'}`}>Produk</button>
              <button onClick={() => setActiveTab('contact')} className={`font-medium transition-colors ${activeTab === 'contact' ? 'text-orange-600' : 'text-gray-600 hover:text-orange-600'}`}>Kontak</button>
              <Button className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600">
                Pesan Sekarang
              </Button>
            </div>

            <button className="md:hidden p-2">
              <div className="space-y-1">
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
                <div className="w-6 h-0.5 bg-gray-600"></div>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm">
                  🥤 Minuman Ringan Berkualitas Tinggi
                </Badge>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                    SONYA DWI KANIA
                  </span>
                  <br />
                  <span className="text-gray-800 text-3xl md:text-4xl">
                    Kesegaran dalam Setiap Tegukan
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Produsen minuman ringan terpercaya di Bandung. Menyajikan kesegaran dan kualitas terbaik untuk setiap momen Anda.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white px-8 py-4 text-lg">
                  Lihat Produk
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg">
                  Hubungi Kami
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">10K+</div>
                  <div className="text-sm text-gray-600">Pelanggan Puas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">50+</div>
                  <div className="text-sm text-gray-600">Variasi Produk</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">5+</div>
                  <div className="text-sm text-gray-600">Tahun Pengalaman</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-green-400 rounded-full blur-3xl opacity-30"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-6xl text-center animate-bounce">🍊</div>
                  <div className="text-6xl text-center animate-bounce delay-100">🍵</div>
                  <div className="text-6xl text-center animate-bounce delay-200">🍓</div>
                  <div className="text-6xl text-center animate-bounce delay-300">🍋</div>
                  <div className="text-6xl text-center animate-bounce delay-400">🍫</div>
                  <div className="text-6xl text-center animate-bounce delay-500">🥥</div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-2xl font-bold text-gray-800">Pilihan Terbaik</p>
                  <p className="text-gray-600">Untuk Kesegaran Anda</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Mengapa Memilih Kami?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami berkomitmen memberikan produk terbaik dengan kualitas yang tidak tertandingi
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Produk Unggulan Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pilihan minuman segar dan berkualitas untuk setiap kesempatan
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
                <div className="relative">
                  <div className="h-48 bg-gradient-to-br from-orange-100 to-green-100 flex items-center justify-center">
                    <div className="text-8xl group-hover:scale-110 transition-transform duration-300">{product.image}</div>
                  </div>
                  <Badge className="absolute top-4 right-4 bg-orange-500 text-white">
                    {product.badge}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
                    <span className="text-lg font-bold text-green-600">{product.price}</span>
                  </div>
                  <Badge variant="secondary" className="mb-3">{product.category}</Badge>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600">
                    Pesan Sekarang
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Pencapaian Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hasil dari kerja keras dan dedikasi kami
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-8 border-0 bg-white/80 backdrop-blur-sm">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  {achievement.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{achievement.title}</h3>
                <p className="text-gray-600">{achievement.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Apa Kata Pelanggan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Testimoni dari pelanggan setia kami
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 border-0 bg-white/80 backdrop-blur-sm">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-semibold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-orange-500 to-green-500 border-0 text-white p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Siap Menikmati Kesegaran?</h2>
            <p className="text-xl mb-8 opacity-90">
              Pesan sekarang dan nikmati kesegaran minuman berkualitas tinggi dari SONYA DWI KANIA
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 text-lg">
                <Phone className="mr-2 w-5 h-5" />
                085373047291
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 text-lg">
                <Mail className="mr-2 w-5 h-5" />
                Email Kami
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <img src="/logo-full.svg" alt="SONYA DWI KANIA Logo" className="w-10 h-10 rounded-full" />
                <h3 className="text-2xl font-bold">SONYA DWI KANIA</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Produsen minuman ringan terpercaya di Bandung sejak 2019.
              </p>
              <div className="flex space-x-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Produk</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Layanan</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Karir</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms & Conditions</Link></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Kebijakan Pengembalian</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak Kami</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-400 text-sm">
                    JLN CIBIUK NO 74 MOCH TOHA, Pasawahan, Dayeuhkolot, Bandung
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-green-500" />
                  <span className="text-gray-400">085373047291</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-400">info@sonyadwikanian.com</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 SONYA DWI KANIA. All rights reserved. | Kode Pos: 40256
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}