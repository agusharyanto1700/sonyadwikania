'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, FileText, ShoppingCart, Users, AlertTriangle, CheckCircle, Scale, Clock, Shield, Package } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const termsSections = [
    {
      title: "Ketentuan Penggunaan Website",
      icon: <Users className="w-6 h-6" />,
      content: [
        "Website ini dimiliki dan dioperasikan oleh SONYA DWI KANIA",
        "Penggunaan website ini tunduk pada syarat dan ketentuan yang berlaku",
        "Pengguna setuju untuk tidak menggunakan website untuk tujuan ilegal",
        "Kami berhak mengubah atau menghentikan layanan sewaktu-waktu",
        "Akun pengguna adalah tanggung jawab masing-masing individu",
        "Kami tidak bertanggung jawab atas kerugian akibat penggunaan website"
      ]
    },
    {
      title: "Syarat dan Ketentuan Pembelian",
      icon: <ShoppingCart className="w-6 h-6" />,
      content: [
        "Harga produk dapat berubah sewaktu-waktu tanpa pemberitahuan",
        "Pembayaran harus dilakukan sebelum pengiriman produk",
        "Stok produk terbatas dan dapat habis sewaktu-waktu",
        "Promo dan diskon tidak dapat digabungkan kecuali disebutkan",
        "Pembatalan pesanan hanya dapat dilakukan sebelum pengiriman",
        "Biaya pengiriman ditanggung oleh pembeli kecuali ada promo"
      ]
    },
    {
      title: "Kebijakan Pengiriman",
      icon: <Package className="w-6 h-6" />,
      content: [
        "Pengiriman dilakukan melalui jasa ekspedisi terpercaya",
        "Estimasi waktu pengiriman 1-3 hari untuk area Bandung",
        "Pengiriman luar kota 3-7 hari kerja",
        "Resi pengiriman akan dikirimkan melalui email atau WhatsApp",
        "Kami tidak bertanggung jawab atas keterlambatan pengiriman",
        "Barang rusak saat pengiriman akan diganti (dengan syarat)"
      ]
    },
    {
      title: "Kebijakan Pengembalian",
      icon: <Clock className="w-6 h-6" />,
      content: [
        "Pengembalian dapat dilakukan dalam 7 hari setelah penerimaan",
        "Produk harus dalam kondisi asli dan belum dibuka",
        "Biaya pengembalian ditanggung oleh pembeli",
        "Pengembalian karena kesalahan kami akan diganti 100%",
        "Pengembalian karena alasan lain akan diproses setelah verifikasi",
        "Uang akan dikembalikan dalam 14 hari kerja"
      ]
    },
    {
      title: "Hak Kekayaan Intelektual",
      icon: <Shield className="w-6 h-6" />,
      content: [
        "Semua konten website adalah hak milik SONYA DWI KANIA",
        "Merek, logo, dan desain produk dilindungi hukum",
        "Dilarang menyalin, mendistribusikan, atau menggunakan konten tanpa izin",
        "Pelanggaran hak kekayaan intelektual akan diproses hukum",
        "Pengguna hanya memiliki lisensi terbatas untuk menggunakan website",
        "Kami berhak menggunakan tindakan hukum untuk melindungi hak kami"
      ]
    },
    {
      title: "Batasan Tanggung Jawab",
      icon: <AlertTriangle className="w-6 h-6" />,
      content: [
        "Website disediakan 'sebagaimana adanya' tanpa jaminan",
        "Kami tidak bertanggung jawab atas kerugian langsung atau tidak langsung",
        "Kami tidak menjamin website bebas dari virus atau malware",
        "Pengguna bertanggung jawab atas keamanan perangkat mereka",
        "Kami tidak bertanggung jawab atas konten dari pihak ketiga",
        "Batasan tanggung jawab berlaku sejauh yang diizinkan hukum"
      ]
    }
  ];

  const legalInfo = [
    {
      title: "Informasi Perusahaan",
      details: [
        "Nama: SONYA DWI KANIA",
        "Alamat: JLN CIBIUK NO 74 MOCH TOHA, Pasawahan, Dayeuhkolot, Bandung",
        "Kode Pos: 40256",
        "Telepon: 085373047291",
        "Email: info@sonyadwikanian.com",
        "NPWP: [Nomor NPWP Perusahaan]"
      ]
    },
    {
      title: "Perizinan Usaha",
      details: [
        "SIUP: [Nomor SIUP]",
        "TDP: [Nomor TDP]",
        "Sertifikat Halal MUI: [Nomor Sertifikat]",
        "Izin Edar BPOM: [Nomor Izin]",
        "Sertifikat ISO 9001:2015",
        "Surat Izin Usaha Perdagangan"
      ]
    }
  ];

  const prohibitedActions = [
    "Menggunakan website untuk aktivitas penipuan atau ilegal",
    "Mencoba meretas atau membobol keamanan website",
    "Mengirim virus, malware, atau kode berbahaya",
    "Melakukan spam atau pengiriman email massal tanpa izin",
    "Menyalahgunakan informasi pelanggan untuk keuntungan pribadi",
    "Membuat akun palsu atau menggunakan identitas orang lain",
    "Mengganggu kelancaran operasional website",
    "Melanggar hak kekayaan intelektual atau privasi orang lain"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                SONYA DWI KANIA
              </h1>
            </Link>
            
            <Link href="/">
              <Button variant="outline" className="border-2 border-red-500 text-red-600 hover:bg-red-50">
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
            <Badge className="bg-red-100 text-red-800 px-4 py-2 text-sm mb-6">
              Syarat & Ketentuan
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                Syarat & Ketentuan Layanan
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Syarat dan ketentuan yang mengatur penggunaan layanan dan produk dari SONYA DWI KANIA.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm text-center hover:shadow-xl transition-shadow">
              <Scale className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">Hukum & Regulasi</h3>
              <p className="text-sm text-gray-600">Mematuhi semua peraturan yang berlaku di Indonesia</p>
            </Card>
            <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm text-center hover:shadow-xl transition-shadow">
              <CheckCircle className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">Transparansi</h3>
              <p className="text-sm text-gray-600">Informasi jelas mengenai produk dan layanan</p>
            </Card>
            <Card className="p-6 border-0 bg-white/80 backdrop-blur-sm text-center hover:shadow-xl transition-shadow">
              <Shield className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-800 mb-2">Perlindungan</h3>
              <p className="text-sm text-gray-600">Melindungi hak dan kepentingan pelanggan</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="pb-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto space-y-8">
            {termsSections.map((section, index) => (
              <Card key={index} className="p-8 border-0 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-shadow">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white mr-4">
                    {section.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">{section.title}</h2>
                </div>
                
                <ul className="space-y-3">
                  {section.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Prohibited Actions Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border-0 bg-white/90 backdrop-blur-sm shadow-2xl">
              <div className="flex items-center mb-6">
                <AlertTriangle className="w-8 h-8 text-red-500 mr-4" />
                <h2 className="text-3xl font-bold text-gray-800">Tindakan yang Dilarang</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {prohibitedActions.map((action, index) => (
                  <div key={index} className="flex items-start p-3 bg-red-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm">{action}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 text-sm">
                  <strong>Peringatan:</strong> Pelanggaran terhadap ketentuan ini dapat mengakibatkan suspensi akun, pemblokiran akses, atau tindakan hukum sesuai dengan peraturan yang berlaku.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Legal Information Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Informasi Legal</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {legalInfo.map((info, index) => (
                <Card key={index} className="p-6 border-0 bg-white/80 backdrop-blur-sm shadow-xl">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{info.title}</h3>
                  <ul className="space-y-2">
                    {info.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="text-gray-700 text-sm">
                        {detail}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-red-500 to-orange-500 border-0 text-white p-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Pertanyaan tentang Syarat & Ketentuan?</h2>
              <p className="text-xl mb-8 opacity-90">
                Jika Anda memiliki pertanyaan atau membutuhkan klarifikasi mengenai syarat dan ketentuan kami, silakan hubungi tim legal kami.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Legal Department</h3>
                  <p className="text-sm opacity-90">legal@sonyadwikanian.com</p>
                </div>
                
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Customer Service</h3>
                  <p className="text-sm opacity-90">085373047291</p>
                </div>
                
                <div className="text-center">
                  <AlertTriangle className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Complaint</h3>
                  <p className="text-sm opacity-90">complaint@sonyadwikanian.com</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4">
                  Hubungi Legal Team
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-red-600 px-8 py-4">
                  Download Syarat & Ketentuan PDF
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-12 px-4 bg-gray-100">
        <div className="container mx-auto text-center">
          <p className="text-gray-600 mb-4">
            Syarat dan ketentuan ini terakhir diperbarui pada: <strong>1 Januari 2024</strong>
          </p>
          <p className="text-gray-600">
            Dengan menggunakan layanan SONYA DWI KANIA, Anda menyatakan telah membaca, memahami, dan menyetujui syarat dan ketentuan yang berlaku.
          </p>
        </div>
      </section>
    </div>
  );
}