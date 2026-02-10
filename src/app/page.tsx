"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import { 
  Search, 
  Menu, 
  Hexagon, 
  CheckCircle,
  Truck,
  Zap,
  History,
  ChevronRight,
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Rocket,
  Factory,
  Calendar,
  X,
  AlertTriangle,
  User,
  Clock,
  Package
} from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const floatingAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const
  }
};

export default function Home() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [coverageInput, setCoverageInput] = useState("");
  const [coverageResult, setCoverageResult] = useState<string | null>(null);

  const handleCheckCoverage = (e: React.FormEvent) => {
    e.preventDefault();
    if (coverageInput.toLowerCase().includes('jakarta') || coverageInput.toLowerCase().includes('bandung')) {
      setCoverageResult('available');
    } else {
      setCoverageResult('unavailable');
    }
  };
  return (
    <div className="bg-light-custom text-dark-custom font-sans transition-colors duration-300 overflow-x-hidden" suppressHydrationWarning>
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-grid-pattern" suppressHydrationWarning></div>
      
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
                  href={item === 'Armada' ? '/fleet' : `#${item.toLowerCase().split(' ')[0]}`} 
                  className="text-sm font-semibold hover:text-primary transition-colors nav-link-animated"
                >
                  {item}
                </Link>
              ))}
              <Link href="/tracking" className="relative overflow-hidden bg-primary text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-lg shadow-primary/20 flex items-center gap-2 group hover:shadow-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98]">
                <span className="btn-shimmer-bg"></span>
                <span className="relative flex items-center gap-2">
                  <Search size={18} />
                  Cek Resi
                </span>
              </Link>
            </nav>
            
            {/* Mobile Menu Button */}
            <button className="md:hidden text-dark-custom hover:text-primary transition-colors">
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-white dark:bg-dark-custom">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest mb-6"
            >
                Layanan Ekspedisi
            </motion.div>
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-4xl md:text-6xl lg:text-7xl font-black text-dark-custom leading-tight mb-8"
            >
                Pilih Solusi Pengiriman <br/><span className="text-primary">Terbaik Untuk Anda</span>
            </motion.h1>
            <motion.p 
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-custom max-w-3xl mx-auto mb-12"
            >
                Dari paket dokumen kilat hingga pengiriman kargo industri berskala besar, DigiPX menghadirkan efisiensi logistik digital tepat di ujung jari Anda.
            </motion.p>
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            >
              {[
                  { id: "reguler", icon: Truck, label: "Reguler" },
                  { id: "instant", icon: Zap, label: "Instant" },
                  { id: "sameday", icon: History, label: "Same Day" },
                  { id: "ftl", icon: Factory, label: "Full Truck Load" }
              ].map((item, i) => (
                  <Link 
                    key={i} 
                    href={`#${item.id}`}
                    className="p-4 rounded-xl border border-border bg-white hover:border-primary transition-all flex flex-col items-center gap-2 group hover:-translate-y-1 duration-300"
                  >
                    <item.icon className="text-primary w-8 h-8 group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-bold text-dark-custom">{item.label}</span>
                  </Link>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Reguler Service */}
        <section className="py-24 scroll-mt-20 bg-light-custom" id="reguler">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                className="flex-1 order-2 lg:order-1"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Efisiensi Tanpa Batas</h2>
                <h3 className="text-4xl font-extrabold text-dark-custom mb-6">Pengiriman Reguler</h3>
                <p className="text-lg text-muted-custom mb-8 leading-relaxed">
                    Solusi pengiriman paling ekonomis untuk kebutuhan bisnis dan personal Anda. Menjangkau seluruh pelosok Indonesia dengan estimasi waktu yang terjadwal pasti.
                </p>
                <div className="space-y-6 mb-10">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <Clock size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-dark-custom">Estimasi Pengiriman</h4>
                            <p className="text-sm text-muted-custom">2 - 5 hari kerja (Tergantung zona tujuan)</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                            <Package size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-dark-custom">Keunggulan Utama</h4>
                            <p className="text-sm text-muted-custom">Tarif kompetitif, asuransi paket, dan pelacakan GPS real-time.</p>
                        </div>
                    </div>
                </div>
                <button onClick={() => setActiveModal('reguler')} className="bg-primary text-white px-8 py-3.5 rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">Pesan Reguler</button>
              </motion.div>
              <motion.div 
                className="flex-1 order-1 lg:order-2"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                    <img alt="Reguler Service" className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgAifrcIyTzry8Br5CQ6URMYJ3PvdOD6J1TnpYctOkMYorWGnADhu5is0swKRt7qAqrFdinKMGAd00oxwZUsyLjr7vLV5LB7RBJAI8LmbNapttAL8BS8LNyq5TcrB6dz48U20Ee7yKbzVPE_G_U2Yf_-hVNTJcYnJahB4ZGMOtZPZCVPvNTXRVJ3oPEEkr6Jzppf9YC8VZZv13ZTIu4xUDajeTCsGZJyEUpiPwUyP1_JM_iDSu6VgQUJmvoostrDn7C4cDv6QmP7M"/>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Instant Service */}
        <section className="py-24 bg-white scroll-mt-20" id="instant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                className="flex-1"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                    <img alt="Instant Service" className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBmSPeAhuKv25iebcV3kFvIYTv1lJ2Gm5QG79iEysPNMJHifHlyXY7iBdT0xiX9riEAHye-yQz3CSLhTA1jUsYOC_EmNK226dAq5FdCgu0ztwHwJvNDthGJyu63co5Al2rtBjOaYIbetPKHuTPBZc0_GtlPnoSSr1cNy8TuCr2EG5VEsO63x0FHka67KZYyWhUjIFFZXoHR129SiWi5BA6cL3NFBWGTWp2cWCNkVGzn3W7Auix18qXXuWyN-5L9lLojTQTyY1DuNM"/>
                </div>
              </motion.div>
              <motion.div 
                className="flex-1"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Kilat & Mendesak</h2>
                <h3 className="text-4xl font-extrabold text-dark-custom mb-6">Layanan Instant</h3>
                <p className="text-lg text-muted-custom mb-8 leading-relaxed">
                    Saat waktu adalah segalanya. Kirimkan paket atau dokumen penting Anda sekarang juga. Driver kami akan segera menjemput dan mengantar langsung ke tujuan tanpa transit.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                    <div className="p-4 rounded-xl bg-light-custom border border-border">
                        <span className="text-primary font-bold block mb-1">Max 3 Jam</span>
                        <p className="text-sm text-muted-custom">Sampai di tangan penerima untuk area dalam kota.</p>
                    </div>
                    <div className="p-4 rounded-xl bg-light-custom border border-border">
                        <span className="text-primary font-bold block mb-1">Door-to-Door</span>
                        <p className="text-sm text-muted-custom">Penjemputan langsung tanpa minimum kuota paket.</p>
                    </div>
                </div>
                <button onClick={() => setActiveModal('instant')} className="bg-primary text-white px-8 py-3.5 rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">Kirim Sekarang</button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Same Day Service */}
        <section className="py-24 scroll-mt-20 bg-light-custom" id="sameday">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <motion.div 
                    className="flex-1 order-2 lg:order-1"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Solusi Retail Modern</h2>
                <h3 className="text-4xl font-extrabold text-dark-custom mb-6">Same Day Delivery</h3>
                <p className="text-lg text-muted-custom mb-8 leading-relaxed">
                    Tingkatkan kepuasan pelanggan bisnis Anda dengan pengiriman di hari yang sama. Ideal untuk bisnis F&B, kosmetik, atau fashion yang membutuhkan kecepatan ekstra dengan harga tetap terjangkau.
                </p>
                <ul className="space-y-4 mb-10 text-muted-custom">
                    <li className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-green-500 font-bold" />
                        Pesan sebelum jam 12:00, sampai sebelum jam 20:00
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-green-500 font-bold" />
                        Tarif flat kompetitif dalam satu area metropolitan
                    </li>
                    <li className="flex items-center gap-3">
                        <CheckCircle size={20} className="text-green-500 font-bold" />
                        Konfirmasi foto penerimaan paket secara digital
                    </li>
                </ul>
                <button onClick={() => setActiveModal('sameday')} className="bg-primary text-white px-8 py-3.5 rounded-xl font-bold hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">Cek Jangkauan</button>
                </motion.div>
                <motion.div 
                    className="flex-1 order-1 lg:order-2"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                    <img alt="Same Day Service" className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIAc9VeLI_18dWnpmqjwLMcSCG9czu8ZYVxL5xi4kp4FRxygzPZ_4hv7mNiXjaKUNTPWY6tOlq4-DBlPd47TPVAM65zV_64rYWUPQbCCPTZQS_rDLXL7hgGajwFcLM861-a4ceubMZvBO8m2Q2t0m5oYFChzDgkFX6y0gw5WOwIOVv0GzOI8Isk6xL9aPszsEfna3eh6fKc_NNq3fmW_XkX9G3f0PHOuW-NVWXIPAxCyt9hQGkzOUdw23TGnW383BXUz-a7J05gA"/>
                </div>
                </motion.div>
            </div>
            </div>
        </section>

        {/* FTL Service Section */}
        <section className="py-24 bg-white scroll-mt-20" id="ftl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Logistik Industri</h2>
                    <h3 className="text-4xl font-extrabold text-dark-custom mb-6">Full Truck Load (FTL)</h3>
                    <p className="text-lg text-muted-custom max-w-3xl mx-auto">
                        Kirim muatan besar dengan satu truk penuh khusus untuk barang Anda. Tanpa transit, tanpa tercampur barang lain, keamanan maksimal untuk rantai pasokan perusahaan Anda.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    <div className="bg-light-custom p-8 rounded-3xl border border-border">
                        <h4 className="text-2xl font-bold mb-6 text-primary">Kapan Harus Menggunakan FTL?</h4>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <Package className="text-primary" size={24} />
                                <p className="text-muted-custom font-medium">Muatan besar yang memenuhi kapasitas truk (di atas 10 ton).</p>
                            </div>
                            <div className="flex gap-4">
                                <AlertTriangle className="text-primary" size={24} />
                                <p className="text-muted-custom font-medium">Barang sensitif atau berharga tinggi yang memerlukan penanganan eksklusif.</p>
                            </div>
                            <div className="flex gap-4">
                                <Rocket className="text-primary" size={24} />
                                <p className="text-muted-custom font-medium">Membutuhkan pengiriman titik-ke-titik paling cepat tanpa bongkar muat di gudang transit.</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-primary p-8 rounded-3xl text-white">
                        <h4 className="text-2xl font-bold mb-6">Dapatkan Penawaran Khusus</h4>
                        <p className="mb-8 opacity-90">Tim ahli kami siap membantu mengatur logistik perusahaan Anda dengan solusi armada yang paling efisien.</p>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <input className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 placeholder:text-white/60 focus:ring-white outline-none text-white" placeholder="Nama Perusahaan" type="text"/>
                            <input className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 placeholder:text-white/60 focus:ring-white outline-none text-white" placeholder="Email Bisnis" type="email"/>
                            <button className="w-full bg-white text-primary font-bold py-3.5 rounded-xl hover:bg-opacity-90 transition-all font-sans" type="submit">Minta Quotation</button>
                        </form>
                    </div>
                </div>
                
                {/* Micro Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {[
                     { val: "24h", label: "Fast Deployment" },
                     { val: "100%", label: "Insured Cargo" },
                     { val: "GPS", label: "Live Tracking" },
                     { val: "24/7", label: "Control Tower" }
                 ].map((stat, i) => (
                    <div key={i} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-border">
                        <div className="text-3xl font-black text-primary mb-2">{stat.val}</div>
                        <div className="text-xs font-bold uppercase tracking-widest text-muted-custom">{stat.label}</div>
                    </div>
                 ))}
                </div>
            </div>
        </section>

        {/* Tentang Kami Section */}
        <section className="py-24 bg-light-custom scroll-mt-20" id="tentang">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <motion.div 
                className="flex-1"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <div className="relative">
                    <div className="absolute -left-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
                    <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative z-10">
                        <img alt="Tentang Kami" className="w-full aspect-square object-cover" src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop" />
                    </div>
                    {/* Experience Badge */}
                    <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-[200px] z-20 hidden md:block">
                        <div className="text-4xl font-black text-primary mb-1">10+</div>
                        <div className="text-sm font-bold text-dark-custom">Tahun Pengalaman</div>
                    </div>
                </div>
              </motion.div>
              <motion.div 
                className="flex-1"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Tentang Kami</h2>
                <h3 className="text-4xl font-extrabold text-dark-custom mb-6">Mengapa Memilih DigiPX?</h3>
                <p className="text-lg text-muted-custom mb-6 leading-relaxed">
                    DigiPX lahir dari visi untuk mendigitalkan rantai pasok logistik di Indonesia. Kami menggabungkan teknologi canggih dengan jaringan armada yang luas untuk memberikan pengalaman pengiriman yang transparan, cepat, dan efisien.
                </p>
                <div className="grid grid-cols-1 gap-4 mb-8">
                    {[
                        { title: "Teknologi Terintegrasi", desc: "Dashboard monitoring real-time untuk kargo Anda." },
                        { title: "Jaringan Luas", desc: "Terhubung dengan 500+ mitra logistik di seluruh nusantara." },
                        { title: "Harga Transparan", desc: "Tidak ada biaya tersembunyi, semua tercatat di sistem." }
                    ].map((item, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-border group hover:border-primary/30 transition-colors">
                            <div className="w-12 h-12 rounded-full bg-light-custom flex items-center justify-center text-primary shadow-sm shrink-0 group-hover:scale-110 transition-transform">
                                <CheckCircle size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-dark-custom mb-1">{item.title}</h4>
                                <p className="text-sm text-muted-custom">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <Link href="#" className="inline-flex items-center gap-2 font-bold text-primary hover:gap-3 transition-all">
                    Pelajari Lebih Lanjut <ArrowRight size={20} />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Tracking Section (Bottom) */}
        <section className="py-16 bg-primary">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-black text-white mb-4">Sudah Melakukan Pengiriman?</h2>
                <p className="text-white/80 mb-8">Pantau posisi barang Anda secara akurat melalui sistem tracking terintegrasi kami.</p>
                <div className="bg-white rounded-2xl p-2 shadow-2xl flex flex-col md:flex-row gap-2 max-w-2xl mx-auto">
                    <input className="flex-1 border-none bg-transparent outline-none px-6 py-4 font-bold text-dark-custom placeholder:text-gray-400" placeholder="Masukkan Nomor Resi (Contoh: DPX-12345678)" type="text"/>
                    <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary-hover transition-all">Lacak Paket</button>
                </div>
            </div>
        </section>

        {/* Armada Section */}
        <section className="py-24" id="armada">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
              <motion.div 
                className="max-w-xl"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Armada Pilihan</h2>
                <h3 className="text-3xl md:text-4xl font-extrabold text-dark-custom mb-4">Kendaraan Tangguh untuk Berbagai Muatan</h3>
                <p className="text-muted-custom text-lg">
                  Validasi kebutuhan logistik Anda dengan beragam pilihan armada yang terawat dan siap jalan.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <Link href="/fleet" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all px-6 py-3 rounded-full bg-primary/5 hover:bg-primary/10">
                  Semua Spesifikasi <ChevronRight size={20} />
                </Link>
              </motion.div>
            </div>
            
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              {[
                { title: "CDE (Engkel)", cap: "2 Ton", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmSPeAhuKv25iebcV3kFvIYTv1lJ2Gm5QG79iEysPNMJHifHlyXY7iBdT0xiX9riEAHye-yQz3CSLhTA1jUsYOC_EmNK226dAq5FdCgu0ztwHwJvNDthGJyu63co5Al2rtBjOaYIbetPKHuTPBZc0_GtlPnoSSr1cNy8TuCr2EG5VEsO63x0FHka67KZYyWhUjIFFZXoHR129SiWi5BA6cL3NFBWGTWp2cWCNkVGzn3W7Auix18qXXuWyN-5L9lLojTQTyY1DuNM" },
                { title: "CDD (Double)", cap: "4 Ton", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAIAc9VeLI_18dWnpmqjwLMcSCG9czu8ZYVxL5xi4kp4FRxygzPZ_4hv7mNiXjaKUNTPWY6tOlq4-DBlPd47TPVAM65zV_64rYWUPQbCCPTZQS_rDLXL7hgGajwFcLM861-a4ceubMZvBO8m2Q2t0m5oYFChzDgkFX6y0gw5WOwIOVv0GzOI8Isk6xL9aPszsEfna3eh6fKc_NNq3fmW_XkX9G3f0PHOuW-NVWXIPAxCyt9hQGkzOUdw23TGnW383BXUz-a7J05gA" },
                { title: "FUSO", cap: "7-15 Ton", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCd6hD_zjPjqOvA_k5_ojzWaIOaZv_Iw0vaIPcTY49O5uWBe3nzH0rF31I8uEzSZKMslygyeubfK3jDo9KOBvFLo_gpd40QTnR29PAVxtiZbZL2685QP5V6KumadnsPVmCyXBVerotw1PvmUwbuOfsK83PibkbyVg48a5Be8UGN6BzssWDUL6LV0DQ3lGwcKbD6gRVOeaETNNLrisDFhDB9JUMrrU8MNRZpHEIIR_hYl_9RBESHLWnKJyjgLTX8ucTqFA6-VCYjC_U" },
                { title: "WINGBOX", cap: "20 Ton", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQlHWgvr67kCL-ySBT3koHA9zsqIxWegg_aMS_l4gjNz1Og8dpRUV75z4Bc81-1EwVj5MwuXHWNUdeBOrm_Qf_NoLtEJPctTKEzIO9rL8TaeVn75ylVNq8ch53cmTqjKGrj4-qkYKH5k7IXgeeeJT4PY97Lf492nBxeoJouPp1V90EvHppkqumWkC6BwZ0nVWme_Fr2hsGzc_Cx4FExvj7jk907anofHTgMJuEvPgEhoBoLiNIsAxs003dvr0Qkv7KJhYn6fySoKU" },
                { title: "TRONTON", cap: "25-30 Ton", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzaAk47IV7y2kuqBfM54WGT4ogmnHKTJeu8_2EZ5VQQmdVS84vaOXwXYmIeygcCo2XKYHkQIFf1rDPQFLojgoFlYYxDMmnQZ_VNxRA_K1vC5VCO3iLqZzls7BHfk939fmE2rnYIt--lLhHDlScoBgj8_PULpCeMAWtZRqmtlMxE-0T2S42A1K8Vsfrq1MXcsJ_PHkZ2PosKdWzoFT9nmHkO_yLiY8WrW28AszkDmHxuWyOE1jG29zr7X9B6T3Zz_FAg4Jjzy9DaTM" }
              ].map((fleet, i) => (
                <motion.div 
                  key={i} 
                  variants={scaleIn}
                  className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#1a0f12] cursor-pointer"
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                    style={{ backgroundImage: `url('${fleet.img}')` }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300"></div>
                  
                  {/* Hover Overlay Color */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay"></div>

                  <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 group-hover:translate-y-[-10px]">
                    <div className="text-primary font-bold text-xs mb-2 px-2 py-1 bg-white/10 backdrop-blur w-fit rounded-lg">Kapasitas: {fleet.cap}</div>
                    <h4 className="text-white text-xl font-extrabold tracking-tight">{fleet.title}</h4>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 border-t border-border bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              {[
                { val: "10k+", label: "Pengiriman Selesai" },
                { val: "500+", label: "Mitra Armada" },
                { val: "99%", label: "Kepuasan Client" },
                { val: "24/7", label: "Dukungan CS" }
              ].map((stat, i) => (
                <motion.div key={i} variants={fadeInUp} className="relative">
                  <div className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-primary to-rose-300 mb-2">{stat.val}</div>
                  <div className="text-xs font-bold text-muted-custom uppercase tracking-widest">{stat.label}</div>
                  {i !== 3 && <div className="hidden lg:block absolute right-[-1.5rem] top-1/2 -translate-y-1/2 h-12 w-px bg-gray-100"></div>}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />

      {/* MODALS IMPLEMENTATION */}
      <AnimatePresence>
        {activeModal && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setActiveModal(null); setCoverageResult(null); }}
              className="fixed inset-0 bg-dark-custom/60 backdrop-blur-md z-[60] flex items-center justify-center p-4"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden ring-1 ring-black/5"
            >
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-primary to-rose-600 p-6 text-white flex justify-between items-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <h3 className="text-xl font-black relative z-10 tracking-tight">
                  {activeModal === 'reguler' && 'Booking Pengiriman Reguler'}
                  {activeModal === 'instant' && 'Order Instant Courier'}
                  {activeModal === 'sameday' && 'Cek Area Same Day'}
                </h3>
                <button onClick={() => { setActiveModal(null); setCoverageResult(null); }} className="relative z-10 hover:bg-white/20 p-2 rounded-full transition-colors active:scale-90 duration-200">
                  <X size={20} />
                </button>
              </div>

              {/* Reguler Form */}
              {activeModal === 'reguler' && (
                <div className="p-8 space-y-6">
                  <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                     <p className="text-sm text-dark-custom font-medium leading-relaxed">
                        <span className="font-bold text-primary">Tips Hemat:</span> Gunakan layanan Reguler untuk pengiriman ke luar kota dengan tarif paling ekonomis.
                     </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="group">
                        <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Lokasi Asal</label>
                        <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-300">
                          <MapPin size={18} className="text-primary mr-3 shrink-0" />
                          <input type="text" placeholder="Kecamatan / Kota Asal" className="bg-transparent w-full outline-none text-sm font-semibold text-dark-custom placeholder:text-muted-custom/50" suppressHydrationWarning />
                        </div>
                      </div>
                      <div className="group">
                        <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Lokasi Tujuan</label>
                        <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-300">
                          <MapPin size={18} className="text-green-600 mr-3 shrink-0" />
                          <input type="text" placeholder="Kecamatan / Kota Tujuan" className="bg-transparent w-full outline-none text-sm font-semibold text-dark-custom placeholder:text-muted-custom/50" suppressHydrationWarning />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-1 group">
                        <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Berat (Kg)</label>
                        <div className="border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-300">
                           <input type="number" placeholder="1" className="w-full bg-transparent outline-none text-sm font-semibold text-dark-custom" suppressHydrationWarning />
                        </div>
                      </div>
                      <div className="flex-[1.5] group">
                         <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Jenis Barang</label>
                         <div className="border border-gray-200 rounded-xl px-2 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-300">
                            <select className="w-full bg-transparent outline-none text-sm font-semibold text-dark-custom h-[46px]" suppressHydrationWarning>
                                <option>Paket Umum</option>
                                <option>Dokumen Penting</option>
                                <option>Elektronik & Gadget</option>
                                <option>Makanan Kering</option>
                            </select>
                         </div>
                      </div>
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-primary to-red-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2">
                    Cek Tarif Sekarang
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}

              {/* Instant Form */}
              {activeModal === 'instant' && (
                <div className="p-8 space-y-6">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100/50 border border-orange-100 p-4 rounded-2xl flex gap-4 items-start shadow-sm">
                    <div className="bg-orange-500 text-white p-2 rounded-lg shadow-orange-200 shadow-lg">
                        <Zap size={20} className="shrink-0" />
                    </div>
                    <div>
                        <h5 className="font-bold text-orange-900 text-sm mb-1">Prioritas Utama</h5>
                        <p className="text-xs text-orange-800/80 leading-relaxed">Driver kami akan tiba dalam <span className="font-bold">20-30 menit</span>. Garansi uang kembali jika telat jemput.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                     <div className="group">
                      <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Titik Penjemputan</label>
                      <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-300">
                         <MapPin size={18} className="text-primary mr-3 shrink-0" />
                         <input type="text" placeholder="Alamat Lengkap / Patokan" className="bg-transparent w-full outline-none text-sm font-semibold text-dark-custom placeholder:text-muted-custom/50" suppressHydrationWarning />
                      </div>
                    </div>
                    <div className="group">
                      <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Detail Penerima</label>
                      <div className="flex items-center border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 transition-all duration-300">
                         <User size={18} className="text-primary mr-3 shrink-0" />
                         <input type="text" placeholder="Nama & No. HP Penerima" className="bg-transparent w-full outline-none text-sm font-semibold text-dark-custom placeholder:text-muted-custom/50" suppressHydrationWarning />
                      </div>
                    </div>
                    <div className="group">
                      <label className="text-xs font-bold text-muted-custom uppercase tracking-wider mb-2 block">Catatan Driver (Opsional)</label>
                      <textarea rows={2} placeholder="Contoh: Titip di satpam, pagar warna hitam..." className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 group-focus-within:bg-white group-focus-within:border-primary group-focus-within:ring-4 group-focus-within:ring-primary/10 outline-none text-sm font-semibold text-dark-custom placeholder:text-muted-custom/50 resize-none transition-all duration-300" suppressHydrationWarning />
                    </div>
                  </div>
                  <button className="w-full bg-gradient-to-r from-primary to-red-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-primary/30 active:scale-[0.98] transition-all duration-300 flex justify-center items-center gap-2">
                    <Rocket size={18} />
                    Panggil Driver Sekarang
                  </button>
                </div>
              )}

              {/* Same Day Checker */}
              {activeModal === 'sameday' && (
                <div className="p-8 text-center">
                  <div className="mb-8 relative">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150 opacity-50"></div>
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-rose-400 rounded-2xl rotate-3 flex items-center justify-center text-white mx-auto mb-6 shadow-xl shadow-primary/30 relative z-10">
                      <MapPin size={36} />
                    </div>
                    <h4 className="text-dark-custom font-black text-2xl mb-2 tracking-tight">Cek Area Jangkauan</h4>
                    <p className="text-muted-custom text-sm max-w-xs mx-auto leading-relaxed">Masukkan lokasi Anda untuk melihat ketersediaan layanan Same Day Delivery.</p>
                  </div>
                  
                  <form onSubmit={handleCheckCoverage} className="relative mb-8 group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Search size={20} className="text-muted-custom group-focus-within:text-primary transition-colors" />
                    </div>
                    <input 
                      type="text" 
                      value={coverageInput}
                      onChange={(e) => setCoverageInput(e.target.value)}
                      placeholder="Ketik Kecamatan atau Kota..." 
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-12 pr-4 py-4 outline-none text-dark-custom font-bold text-lg focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300 placeholder:text-muted-custom/40 placeholder:font-medium"
                      suppressHydrationWarning
                    />
                    <button type="submit" className="absolute right-2 top-2 bottom-2 bg-primary text-white aspect-square rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-primary/20 flex items-center justify-center">
                      <ArrowRight size={20} />
                    </button>
                  </form>

                  <AnimatePresence mode="wait">
                    {coverageResult === 'available' && (
                        <motion.div 
                            key="available"
                            initial={{ opacity: 0, scale: 0.9 }} 
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }} 
                            className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 flex items-center gap-4 text-left shadow-sm"
                        >
                        <div className="bg-emerald-500 text-white p-3 rounded-xl shadow-lg shadow-emerald-200 shrink-0"><CheckCircle size={24} /></div>
                        <div>
                            <p className="text-emerald-900 font-bold text-lg font-jakarta">Hore! Area Terjangkau</p>
                            <p className="text-emerald-700/80 text-xs font-semibold mt-1">Estimasi sampai: Hari ini sebelum 20:00</p>
                        </div>
                        </motion.div>
                    )}

                    {coverageResult === 'unavailable' && (
                        <motion.div 
                            key="unavailable"
                            initial={{ opacity: 0, scale: 0.9 }} 
                            animate={{ opacity: 1, scale: 1 }} 
                             exit={{ opacity: 0, scale: 0.9 }} 
                            className="bg-rose-50 border border-rose-100 rounded-2xl p-5 flex items-center gap-4 text-left shadow-sm"
                        >
                        <div className="bg-rose-500 text-white p-3 rounded-xl shadow-lg shadow-rose-200 shrink-0"><X size={24} /></div>
                        <div>
                            <p className="text-rose-900 font-bold text-lg font-jakarta">Yah, Belum Tersedia</p>
                            <p className="text-rose-700/80 text-xs font-semibold mt-1">Kami sedang memperluas jangkauan ke area ini segera.</p>
                        </div>
                        </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
