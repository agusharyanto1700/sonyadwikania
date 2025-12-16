'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, ArrowLeft, Users, Target, Heart, Award, Calendar, TrendingUp, Globe, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const milestones = [
    {
      year: "2019",
      title: "Awal Perjalanan",
      description: "SONYA DWI KANIA didirikan dengan visi menyediakan minuman berkualitas untuk masyarakat Bandung",
      icon: <Calendar className="w-6 h-6" />
    },
    {
      year: "2020",
      title: "Ekspansi Produk",
      description: "Menambah 20 varian minuman baru dan memperluas jaringan distribusi",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      year: "2021",
      title: "Sertifikasi Halal",
      description: "Mendapatkan sertifikasi halal MUI untuk semua produk",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      year: "2022",
      title: "Digitalisasi",
      description: "Meluncurkan sistem pemesanan online dan aplikasi mobile",
      icon: <Globe className="w-6 h-6" />
    },
    {
      year: "2023",
      title: "Penghargaan",
      description: "Menerima penghargaan sebagai UKM Terbaik di Kota Bandung",
      icon: <Award className="w-6 h-6" />
    },
    {
      year: "2024",
      title: "Inovasi Berkelanjutan",
      description: "Meluncurkan produk eco-friendly dan program berkelanjutan",
      icon: <Heart className="w-6 h-6" />
    }
  ];

  const values = [
    {
      title: "Kualitas Terbaik",
      description: "Kami hanya menggunakan bahan-bahan pilihan terbaik dan proses produksi yang ketat",
      icon: <Award className="w-8 h-8" />,
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Kepuasan Pelanggan",
      description: "Kepuasan pelanggan adalah prioritas utama kami dalam setiap layanan",
      icon: <Heart className="w-8 h-8" />,
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Inovasi",
      description: "Terus berinovasi dalam produk dan layanan untuk memenuhi kebutuhan pasar",
      icon: <Target className="w-8 h-8" />,
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Integritas",
      description: "Berbisnis dengan jujur, transparan, dan bertanggung jawab",
      icon: <Users className="w-8 h-8" />,
      color: "from-green-500 to-teal-500"
    }
  ];

  const team = [
    {
      name: "Sonya Dwi Kania",
      role: "Founder & CEO",
      description: "Pemimpin dengan visi untuk menyediakan minuman berkualitas tinggi",
      image: "👩‍💼"
    },
    {
      name: "Tim Produksi",
      role: "Production Team",
      description: "Tim ahli yang berdedikasi dalam menghasilkan produk terbaik",
      image: "👥"
    },
    {
      name: "Tim Pemasaran",
      role: "Marketing Team",
      description: "Tim kreatif yang mempromosikan produk ke seluruh Indonesia",
      image: "📢"
    },
    {
      name: "Tim Layanan",
      role: "Service Team",
      description: "Tim ramah yang siap melayani pelanggan dengan sepenuh hati",
      image: "🤝"
    }
  ];

  const certifications = [
    {
      name: "Sertifikasi Halal MUI",
      description: "Semua produk telah tersertifikasi halal oleh Majelis Ulama Indonesia",
      icon: "🕌"
    },
    {
      name: "BPOM RI",
      description: "Terdaftar resmi di Badan Pengawas Obat dan Makanan Republik Indonesia",
      icon: "🏥"
    },
    {
      name: "ISO 9001:2015",
      description: "Sistem manajemen mutu yang terstandarisasi internasional",
      icon: "🏆"
    },
    {
      name: "HACCP",
      description: "Sistem pengendalian keamanan pangan",
      icon: "🛡️"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-green-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                SONYA DWI KANIA
              </h1>
            </Link>
            
            <Link href="/">
              <Button variant="outline" className="border-2 border-orange-500 text-orange-600 hover:bg-orange-50">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Kembali
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm mb-6">
              Tentang Perusahaan
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent">
                SONYA DWI KANIA
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Produsen minuman ringan terpercaya di Bandung yang berkomitmen menyediakan produk berkualitas tinggi dengan bahan alami pilihan terbaik.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Visi Kami</h3>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi produsen minuman ringan terkemuka di Indonesia yang dikenal dengan kualitas, inovasi, dan kepuasan pelanggan yang setia.
                </p>
              </Card>
              
              <Card className="p-8 border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Misi Kami</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Menyediakan minuman berkualitas tinggi dengan bahan alami</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Mengembangkan inovasi produk yang sehat dan bergizi</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Memberikan pelayanan terbaik untuk kepuasan pelanggan</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Berkontribusi pada perekonomian lokal dan nasional</span>
                  </li>
                </ul>
              </Card>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-green-400 rounded-full blur-3xl opacity-30"></div>
              <Card className="relative p-8 border-0 bg-white/90 backdrop-blur-sm shadow-2xl">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Profil Perusahaan</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Nama Perusahaan</span>
                    <span className="font-semibold text-gray-800">SONYA DWI KANIA</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Tahun Berdiri</span>
                    <span className="font-semibold text-gray-800">2019</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Jenis Usaha</span>
                    <span className="font-semibold text-gray-800">Industri Minuman Ringan</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="text-gray-600">Lokasi</span>
                    <span className="font-semibold text-gray-800">Bandung, Jawa Barat</span>
                  </div>
                  <div className="flex justify-between py-3">
                    <span className="text-gray-600">Status</span>
                    <Badge className="bg-green-100 text-green-800">Aktif & Berkembang</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Nilai-Nilai Perusahaan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Prinsip yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-full flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Perjalanan Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Milestone penting dalam sejarah SONYA DWI KANIA
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-green-500"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-shadow">
                      <div className={`flex items-center ${index % 2 === 0 ? 'justify-end' : 'justify-start'} mb-3`}>
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center text-white">
                          {milestone.icon}
                        </div>
                      </div>
                      <Badge className="bg-orange-100 text-orange-800 mb-2">{milestone.year}</Badge>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </Card>
                  </div>
                  
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white border-4 border-orange-500 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Tim Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Orang-orang hebat di balik kesuksesan SONYA DWI KANIA
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{member.image}</div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                  <Badge variant="secondary" className="mb-3">{member.role}</Badge>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Sertifikasi & Penghargaan</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pengakuan resmi atas komitmen kualitas kami
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 border-0 bg-white/80 backdrop-blur-sm text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{cert.name}</h3>
                <p className="text-gray-600 text-sm">{cert.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-orange-500 to-green-500 border-0 text-white p-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Hubungi Kami</h2>
              <p className="text-xl mb-8 opacity-90">
                Tertarik untuk bermitra atau ingin mengetahui lebih lanjut tentang produk kami?
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Alamat</h3>
                  <p className="text-sm opacity-90">
                    JLN CIBIUK NO 74 MOCH TOHA<br />
                    Pasawahan, Dayeuhkolot<br />
                    Bandung, Jawa Barat 40256
                  </p>
                </div>
                
                <div className="text-center">
                  <Phone className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Telepon</h3>
                  <p className="text-sm opacity-90">085373047291</p>
                </div>
                
                <div className="text-center">
                  <Mail className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-sm opacity-90">info@sonyadwikanian.com</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4">
                  <Phone className="mr-2 w-5 h-5" />
                  Hubungi Sekarang
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4">
                  <Mail className="mr-2 w-5 h-5" />
                  Kirim Email
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}