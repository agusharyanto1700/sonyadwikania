'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const privacySections = [
    {
      title: "Informasi yang Kami Kumpulkan",
      icon: <Database className="w-6 h-6" />,
      content: [
        "Informasi pribadi: nama, alamat email, nomor telepon, alamat pengiriman",
        "Informasi transaksi: riwayat pembelian, metode pembayaran, detail pesanan",
        "Informasi teknis: alamat IP, browser, perangkat, cookie dan data penggunaan",
        "Informasi komunikasi: pesan yang dikirim melalui formulir kontak atau email"
      ]
    },
    {
      title: "Bagaimana Kami Menggunakan Informasi",
      icon: <Eye className="w-6 h-6" />,
      content: [
        "Memproses dan menyelesaikan transaksi pembelian",
        "Mengirimkan produk yang dipesan ke alamat yang benar",
        "Menginformasikan status pesanan dan pengiriman",
        "Memberikan layanan pelanggan dan dukungan teknis",
        "Mengirimkan penawaran khusus dan informasi produk (dengan persetujuan)",
        "Meningkatkan kualitas produk dan layanan kami"
      ]
    },
    {
      title: "Perlindungan Data Pribadi",
      icon: <Lock className="w-6 h-6" />,
      content: [
        "Data pribadi dilindungi dengan enkripsi SSL",
        "Akses terbatas hanya untuk staf yang berwenang",
        "Server aman dengan firewall dan sistem keamanan berlapis",
        "Backup data teratur untuk mencegah kehilangan informasi",
        "Tidak ada penjualan data pihak ketiga tanpa persetujuan",
        "Pemantauan keamanan 24/7 untuk mendeteksi ancaman"
      ]
    },
    {
      title: "Hak Privasi Anda",
      icon: <UserCheck className="w-6 h-6" />,
      content: [
        "Hak untuk mengakses data pribadi yang kami simpan",
        "Hak untuk memperbaiki data yang tidak akurat",
        "Hak untuk menghapus data pribadi (dengan batasan tertentu)",
        "Hak untuk menolak pemasaran langsung",
        "Hak untuk membatasi pemrosesan data",
        "Hak untuk memindahkan data ke layanan lain"
      ]
    },
    {
      title: "Kebijakan Cookie",
      icon: <FileText className="w-6 h-6" />,
      content: [
        "Cookie digunakan untuk meningkatkan pengalaman pengguna",
        "Cookie esensial untuk fungsi dasar website",
        "Cookie analitis untuk memahami penggunaan website",
        "Cookie pemasaran untuk penawaran yang relevan",
        "Pengguna dapat mengelola preferensi cookie melalui browser",
        "Cookie pihak ketiga dengan kebijakan privasi terpisah"
      ]
    },
    {
      title: "Pembagian Informasi",
      icon: <AlertCircle className="w-6 h-6" />,
      content: [
        "Kami tidak menjual data pribadi kepada pihak ketiga",
        "Informasi dibagikan hanya untuk tujuan layanan (ekspedisi, pembayaran)",
        "Mitra layanan memiliki kebijakan privasi yang ketat",
        "Data dapat dibagikan jika diwajibkan oleh hukum",
        "Informasi anonim dapat digunakan untuk analisis dan penelitian",
        "Kami bertanggung jawab atas keamanan data yang dibagikan"
      ]
    }
  ];

  const complianceBadges = [
    { name: "GDPR Compliant", description: "Mematuhi regulasi privasi Eropa" },
    { name: "ISO 27001", description: "Sistem manajemen keamanan informasi" },
    { name: "SSL Encrypted", description: "Enkripsi data end-to-end" },
    { name: "Data Protection", description: "Perlindungan data berlapis" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SONYA DWI KANIA
              </h1>
            </Link>
            
            <Link href="/">
              <Button variant="outline" className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50">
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
            <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm mb-6">
              Kebijakan Privasi
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Privasi & Keamanan Data
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              SONYA DWI KANIA berkomitmen melindungi privasi dan keamanan data pribadi pelanggan sesuai dengan peraturan yang berlaku.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {complianceBadges.map((badge, index) => (
              <Card key={index} className="p-6 border-0 bg-white/80 backdrop-blur-sm text-center hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{badge.name}</h3>
                <p className="text-sm text-gray-600">{badge.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="pb-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto space-y-8">
            {privacySections.map((section, index) => (
              <Card key={index} className="p-8 border-0 bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-shadow">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mr-4">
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

      {/* Data Retention Section */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border-0 bg-white/90 backdrop-blur-sm shadow-2xl">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Penyimpanan Data</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Durasi Penyimpanan</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Data transaksi: 7 tahun</li>
                    <li>• Data akun pelanggan: Selama akun aktif</li>
                    <li>• Log sistem: 90 hari</li>
                    <li>• Cookie sesi: Hingga browser ditutup</li>
                    <li>• Cookie persisten: 1 tahun</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Proses Penghapusan</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Permintaan verifikasi identitas</li>
                    <li>• Proses penghapusan dalam 30 hari</li>
                    <li>• Konfirmasi penghapusan dikirim</li>
                    <li>• Data cadangan dihapus dalam 90 hari</li>
                    <li>• Pengecualian untuk kewajiban hukum</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-blue-500 to-purple-500 border-0 text-white p-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Pertanyaan tentang Privasi?</h2>
              <p className="text-xl mb-8 opacity-90">
                Jika Anda memiliki pertanyaan tentang kebijakan privasi kami atau ingin mengelola data pribadi Anda, jangan ragu untuk menghubungi kami.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Privacy Officer</h3>
                  <p className="text-sm opacity-90">privacy@sonyadwikanian.com</p>
                </div>
                
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">DPO Contact</h3>
                  <p className="text-sm opacity-90">dpo@sonyadwikanian.com</p>
                </div>
                
                <div className="text-center">
                  <AlertCircle className="w-8 h-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Hotline</h3>
                  <p className="text-sm opacity-90">085373047291</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4">
                  Hubungi Privacy Officer
                </Button>
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4">
                  Download Kebijakan PDF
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
            Kebijakan privasi ini terakhir diperbarui pada: <strong>1 Januari 2024</strong>
          </p>
          <p className="text-gray-600">
            SONYA DWI KANIA berhak mengubah kebijakan privasi ini sewaktu-waktu. Perubahan akan diberitahukan melalui website atau email.
          </p>
        </div>
      </section>
    </div>
  );
}