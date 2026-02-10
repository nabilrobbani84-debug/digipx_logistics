"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import { 
  Search, 
  Menu, 
  Hexagon, 
  MapPin, 
  Calendar, 
  Package, 
  Truck, 
  User, 
  Mail, 
  Phone, 
  CheckCircle,
  ArrowRight,
  Info
} from 'lucide-react';
import { useState } from 'react';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function FTLPage() {
  const [selectedFleet, setSelectedFleet] = useState<string | null>(null);

  const fleets = [
    { id: 'cde', name: 'CDE (Engkel)', capacity: '2 Ton' },
    { id: 'cdd', name: 'CDD (Double)', capacity: '4 Ton' },
    { id: 'fuso', name: 'Fuso', capacity: '8 Ton' },
    { id: 'tronton', name: 'Tronton', capacity: '25 Ton' },
  ];

  return (
    <div className="bg-light-custom text-dark-custom font-sans transition-colors duration-300 min-h-screen flex flex-col">
       {/* Header Navigation */}
       <header className="sticky top-0 z-50 bg-light-custom/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="text-primary relative">
                <Hexagon className="w-8 h-8 fill-transparent stroke-[3px] group-hover:rotate-12 transition-transform duration-300" />
                <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-dark-custom group-hover:text-primary transition-colors">DigiPX</span>
            </Link>
            
            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {['Layanan', 'Armada', 'Tentang Kami'].map((item) => (
                <Link 
                  key={item}
                  href={item === 'Armada' ? '/fleet' : `/#${item.toLowerCase().split(' ')[0]}`} 
                  className="text-sm font-semibold hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
              <Link href="/tracking" className="bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 hover:bg-primary/90 transition-all">
                <Search size={18} />
                Cek Resi
              </Link>
            </nav>
            
            {/* Mobile Menu Button */}
            <button className="md:hidden text-dark-custom hover:text-primary transition-colors">
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-primary text-white py-16 md:py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur text-white text-xs font-bold uppercase tracking-widest mb-6 border border-white/20">
                        <Truck size={14} />
                        Booking Full Truck Load
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">Sewa Truk FTL</h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Solusi pengiriman barang dalam jumlah besar dengan satu armada khusus. Lebih aman, lebih cepat, dan rute fleksibel sesuai kebutuhan bisnis Anda.
                    </p>
                </motion.div>
            </div>
        </section>

        {/* Booking Form Section */}
        <section className="py-12 md:py-20 -mt-10 relative z-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col lg:flex-row gap-8"
                >
                    {/* Form Side */}
                    <div className="flex-[2] bg-white rounded-3xl shadow-xl border border-border overflow-hidden">
                        <div className="p-8 border-b border-border bg-gray-50/50">
                            <h2 className="text-xl font-bold text-dark-custom flex items-center gap-2">
                                <Info className="text-primary" size={20} />
                                Formulir Pemesanan Armada
                            </h2>
                            <p className="text-muted-custom text-sm mt-1">Lengkapi detail berikut untuk mendapatkan penawaran harga terbaik.</p>
                        </div>
                        
                        <form className="p-8 space-y-8" onSubmit={(e) => e.preventDefault()}>
                            {/* Rute */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-custom">1. Rute Pengiriman</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-dark-custom flex items-center gap-2">
                                            <MapPin size={16} className="text-primary" /> Lokasi Muat (Origin)
                                        </label>
                                        <input type="text" placeholder="Kecamatan, Kota, atau Kode Pos" className="w-full bg-light-custom border border-border rounded-xl px-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-dark-custom flex items-center gap-2">
                                            <MapPin size={16} className="text-green-600" /> Lokasi Bongkar (Destination)
                                        </label>
                                        <input type="text" placeholder="Kecamatan, Kota, atau Kode Pos" className="w-full bg-light-custom border border-border rounded-xl px-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                                    </div>
                                </div>
                            </div>

                            <hr className="border-border border-dashed" />

                            {/* Jadwal & Muatan */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-custom">2. Jadwal & Muatan</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-dark-custom flex items-center gap-2">
                                            <Calendar size={16} className="text-primary" /> Rencana Muat
                                        </label>
                                        <input type="date" className="w-full bg-light-custom border border-border rounded-xl px-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-dark-custom flex items-center gap-2">
                                            <Package size={16} className="text-primary" /> Jenis Barang
                                        </label>
                                        <input type="text" placeholder="Contoh: Elektronik, Furniture, etc." className="w-full bg-light-custom border border-border rounded-xl px-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                                    </div>
                                </div>
                            </div>

                            <hr className="border-border border-dashed" />

                            {/* Pilih Armada */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-custom">3. Jenis Armada</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {fleets.map((fleet) => (
                                        <div 
                                            key={fleet.id}
                                            onClick={() => setSelectedFleet(fleet.id)}
                                            className={`cursor-pointer rounded-xl border-2 p-4 text-center transition-all duration-300 ${selectedFleet === fleet.id ? 'border-primary bg-primary/5' : 'border-border bg-white hover:border-primary/50'}`}
                                        >
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-3 transition-colors ${selectedFleet === fleet.id ? 'bg-primary text-white' : 'bg-light-custom text-muted-custom'}`}>
                                                <Truck size={20} />
                                            </div>
                                            <div className="font-bold text-dark-custom text-sm">{fleet.name}</div>
                                            <div className="text-xs text-muted-custom mt-1">{fleet.capacity}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <hr className="border-border border-dashed" />

                            {/* Kontak */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-custom">4. Data Pemesan</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-dark-custom">Nama Lengkap / Perusahaan</label>
                                        <div className="relative">
                                            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-custom" />
                                            <input type="text" className="w-full bg-light-custom border border-border rounded-xl pl-11 pr-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="Nama Anda" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-dark-custom">Nomor WhatsApp</label>
                                        <div className="relative">
                                            <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-custom" />
                                            <input type="tel" className="w-full bg-light-custom border border-border rounded-xl pl-11 pr-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="0812xxxx" />
                                        </div>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-dark-custom">Alamat Email</label>
                                        <div className="relative">
                                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-custom" />
                                            <input type="email" className="w-full bg-light-custom border border-border rounded-xl pl-11 pr-4 py-3 text-dark-custom focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" placeholder="email@perusahaan.com" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl shadow-xl shadow-primary/20 hover:bg-primary-hover hover:scale-[1.01] transition-all flex items-center justify-center gap-2 group">
                                Minta Penawaran Resmi
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>
                    </div>

                    {/* Sidebar Side */}
                    <div className="flex-1 space-y-6">
                        <div className="bg-dark-custom text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Hexagon size={120} />
                             </div>
                             <h3 className="text-xl font-bold mb-4 relative z-10">Mengapa DigiPX FTL?</h3>
                             <ul className="space-y-4 relative z-10">
                                {[
                                    "Harga All-in (Driver + BBM)",
                                    "Asuransi Muatan s/d 100 Juta",
                                    "Live Tracking Real-time",
                                    "Surat Jalan Digital (e-POD)",
                                    "Pembayaran Tempo (untuk B2B)"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                                        <CheckCircle size={16} className="text-primary shrink-0" />
                                        {item}
                                    </li>
                                ))}
                             </ul>
                        </div>

                        <div className="bg-white p-6 rounded-3xl shadow-lg border border-border">
                            <h3 className="font-bold text-dark-custom mb-2">Butuh Bantuan Cepat?</h3>
                            <p className="text-sm text-muted-custom mb-4">Tim CS kami siap membantu Anda 24/7 untuk konsultasi jenis truk yang tepat.</p>
                            <a href="#" className="flex items-center justify-center gap-2 w-full py-3 bg-green-50 text-green-700 font-bold rounded-xl hover:bg-green-100 transition-colors">
                                <Phone size={18} />
                                Hubungi via WhatsApp
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
