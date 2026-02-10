"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import Footer from '@/components/Footer';
import { 
  Search, 
  Menu, 
  Truck, 
  ChevronDown, 
  Share2, 
  UserCheck, 
  Target, 
  Headphones, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Hexagon,
  X,
  Check,
  Info 
} from 'lucide-react';

export default function FleetPage() {
  const [selectedFleet, setSelectedFleet] = useState<any>(null);

  const fleets = [
    {
      title: "CDE (Colt Diesel Engkel)",
      subtitle: "Truk 4 Roda",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmSPeAhuKv25iebcV3kFvIYTv1lJ2Gm5QG79iEysPNMJHifHlyXY7iBdT0xiX9riEAHye-yQz3CSLhTA1jUsYOC_EmNK226dAq5FdCgu0ztwHwJvNDthGJyu63co5Al2rtBjOaYIbetPKHuTPBZc0_GtlPnoSSr1cNy8TuCr2EG5VEsO63x0FHka67KZYyWhUjIFFZXoHR129SiWi5BA6cL3NFBWGTWp2cWCNkVGzn3W7Auix18qXXuWyN-5L9lLojTQTyY1DuNM",
      tag: "POPULER",
      specs: [
        { label: "Kapasitas Maks", value: "2.2 Ton" },
        { label: "Dimensi (PxLxT)", value: "3.1 x 1.7 x 1.7 m" },
        { label: "Volume", value: "9 CBM" },
        { label: "Penggunaan", value: "Urban / City" }
      ],
      description: "Truk CDE (Colt Diesel Engkel) adalah pilihan paling efisien untuk pengiriman dalam kota atau area dengan akses jalan terbatas. Dengan dimensi yang compact namun kapasitas muat yang cukup besar, truk ini menjadi favorit untuk distribusi retail dan pindahan rumah skala kecil.",
      features: ["Akses jalan sempit", "Biaya operasional rendah", "Bongkar muat cepat", "Tersedia bak terbuka & box tertutup"],
      cocokUntuk: ["Pindahan Rumah / Kos", "Distribusi Barang Retail", "Pengiriman Katering", "Event Organizer Equipment"]
    },
    {
      title: "CDD (Colt Diesel Double)",
      subtitle: "Truk 6 Roda",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAIAc9VeLI_18dWnpmqjwLMcSCG9czu8ZYVxL5xi4kp4FRxygzPZ_4hv7mNiXjaKUNTPWY6tOlq4-DBlPd47TPVAM65zV_64rYWUPQbCCPTZQS_rDLXL7hgGajwFcLM861-a4ceubMZvBO8m2Q2t0m5oYFChzDgkFX6y0gw5WOwIOVv0GzOI8Isk6xL9aPszsEfna3eh6fKc_NNq3fmW_XkX9G3f0PHOuW-NVWXIPAxCyt9hQGkzOUdw23TGnW383BXUz-a7J05gA",
      tag: null,
      specs: [
        { label: "Kapasitas Maks", value: "4.5 Ton" },
        { label: "Dimensi (PxLxT)", value: "4.3 x 2.0 x 2.0 m" },
        { label: "Volume", value: "16 CBM" },
        { label: "Penggunaan", value: "Antar Kota" }
      ],
      description: "Truk CDD (Colt Diesel Double) menawarkan kapasitas dua kali lipat dari CDE dengan stabilitas 6 roda yang lebih baik. Sangat cocok untuk pengiriman jarak menengah antar kota atau distribusi barang dengan volume yang lebih besar.",
      features: ["Kapasitas volume besar", "Stabil di jalan tol", "Ideal untuk barang berat", "Opsi Long Chassis tersedia"],
      cocokUntuk: ["Distribusi FMCG", "Pengiriman Bahan Bangunan", "Pindahan Kantor", "Logistik E-commerce"]
    },
    {
      title: "Fuso Medium",
      subtitle: "Heavy Duty Truck",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCd6hD_zjPjqOvA_k5_ojzWaIOaZv_Iw0vaIPcTY49O5uWBe3nzH0rF31I8uEzSZKMslygyeubfK3jDo9KOBvFLo_gpd40QTnR29PAVxtiZbZL2685QP5V6KumadnsPVmCyXBVerotw1PvmUwbuOfsK83PibkbyVg48a5Be8UGN6BzssWDUL6LV0DQ3lGwcKbD6gRVOeaETNNLrisDFhDB9JUMrrU8MNRZpHEIIR_hYl_9RBESHLWnKJyjgLTX8ucTqFA6-VCYjC_U",
      tag: null,
      specs: [
        { label: "Kapasitas Maks", value: "8 - 15 Ton" },
        { label: "Dimensi (PxLxT)", value: "6.2 x 2.4 x 2.4 m" },
        { label: "Volume", value: "30 CBM" },
        { label: "Penggunaan", value: "Distribusi Logistik" }
      ],
      description: "Truk Fuso adalah workhorse logistik industri. Dirancang untuk muatan berat dan perjalanan jarak jauh. Pilihan utama untuk pabrik, distributor utama, dan proyek konstruksi yang membutuhkan pengangkutan material dalam jumlah masif.",
      features: ["Daya angkut tonase tinggi", "Mesin tangguh jarak jauh", "Ruang kargo luas", "Tahan cuaca ekstrem"],
      cocokUntuk: ["Logistik Industri Manufaktur", "Pengiriman Mesin Berat", "Distribusi Pupuk & Pertanian", "Ekspedisi Muatan Besar"]
    },
    {
      title: "Wingbox",
      subtitle: "High Capacity Loader",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQlHWgvr67kCL-ySBT3koHA9zsqIxWegg_aMS_l4gjNz1Og8dpRUV75z4Bc81-1EwVj5MwuXHWNUdeBOrm_Qf_NoLtEJPctTKEzIO9rL8TaeVn75ylVNq8ch53cmTqjKGrj4-qkYKH5k7IXgeeeJT4PY97Lf492nBxeoJouPp1V90EvHppkqumWkC6BwZ0nVWme_Fr2hsGzc_Cx4FExvj7jk907anofHTgMJuEvPgEhoBoLiNIsAxs003dvr0Qkv7KJhYn6fySoKU",
      tag: "REKOMENDASI",
      specs: [
        { label: "Kapasitas Maks", value: "20 - 25 Ton" },
        { label: "Dimensi (PxLxT)", value: "9.5 x 2.4 x 2.5 m" },
        { label: "Volume", value: "55 CBM" },
        { label: "Penggunaan", value: "Manufacturing" }
      ],
      description: "Wingbox menghadirkan efisiensi bongkar muat terbaik berkat pintu samping yang dapat dibuka penuh (seperti sayap). Mempercepat proses loading/unloading menggunakan forklift hingga 50% lebih cepat dibandingkan truk box biasa.",
      features: ["Akses 3 sisi (Kiri, Kanan, Belakang)", "Efisiensi waktu loading tinggi", "Keamanan barang terjamin (sealed)", "Kapasitas setara kontainer 40ft"],
      cocokUntuk: ["Automotive Parts", "Palletized Goods", "Electronic Consumer Goods", "High Value Cargo"]
    }
  ];

  return (
    <div className="bg-light-custom text-dark-custom font-sans relative">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-light-custom/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="text-primary relative">
                <Hexagon className="w-8 h-8 fill-transparent stroke-[3px] group-hover:rotate-12 transition-transform duration-300" />
                <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-dark-custom group-hover:text-primary transition-colors">DigiPX</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors">Layanan</Link>
              <Link href="#" className="text-sm font-bold text-primary border-b-2 border-primary pb-1">Armada</Link>
              <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors">Tentang Kami</Link>
              <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2 hover:scale-105 active:scale-95">
                <Search size={18} />
                Cek Resi
              </button>
            </nav>
            <button className="md:hidden text-dark-custom hover:text-primary transition-colors">
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden bg-dark-custom text-white">
          <div className="absolute inset-0 opacity-20 bg-cover bg-center" suppressHydrationWarning style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQlHWgvr67kCL-ySBT3koHA9zsqIxWegg_aMS_l4gjNz1Og8dpRUV75z4Bc81-1EwVj5MwuXHWNUdeBOrm_Qf_NoLtEJPctTKEzIO9rL8TaeVn75ylVNq8ch53cmTqjKGrj4-qkYKH5k7IXgeeeJT4PY97Lf492nBxeoJouPp1V90EvHppkqumWkC6BwZ0nVWme_Fr2hsGzc_Cx4FExvj7jk907anofHTgMJuEvPgEhoBoLiNIsAxs003dvr0Qkv7KJhYn6fySoKU')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a0f12] via-[#1a0f12]/80 to-transparent"></div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/30">
                <Truck size={16} />
                Fleet Solutions for Business
              </div>
              <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                Solusi Armada <span className="text-primary">Terlengkap</span> Untuk Kebutuhan Bisnis Anda
              </h1>
              <p className="text-lg text-white/70 mb-10 leading-relaxed">
                Dari pengiriman dalam kota hingga distribusi logistik antar pulau, DigiPX menyediakan berbagai tipe kendaraan dengan spesifikasi standar industri untuk memastikan keamanan dan efisiensi muatan Anda.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#daftar-armada" suppressHydrationWarning className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-primary-hover transition-all flex items-center gap-2 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
                  Eksplor Armada <ChevronDown />
                </a>
                <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-colors">
                  Konsultasi Logistik
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Fleet List Section */}
        <section id="daftar-armada" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">Spesifikasi Detail</h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-dark-custom">Pilih Kendaraan Sesuai Kebutuhan</h3>
              <p className="mt-4 text-muted-custom max-w-2xl mx-auto">
                Dapatkan informasi teknis lengkap mulai dari kapasitas tonase hingga dimensi ruang muat untuk perencanaan logistik yang lebih akurat.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {fleets.map((fleet, index) => (
                <motion.div 
                  key={index} 
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-3xl overflow-hidden border border-border flex flex-col md:flex-row group hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
                >
                  <div className="md:w-2/5 relative overflow-hidden h-64 md:h-auto">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                      style={{ backgroundImage: `url('${fleet.image}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                    {fleet.tag && (
                      <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg">
                        {fleet.tag}
                      </div>
                    )}
                  </div>
                  <div className="md:w-3/5 p-8 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-2xl font-extrabold text-dark-custom">{fleet.title}</h4>
                        <p className="text-primary font-bold text-sm">{fleet.subtitle}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6 mb-8">
                      {fleet.specs.map((spec, idx) => (
                        <div key={idx} className="flex flex-col gap-1">
                          <span className="text-[10px] text-muted-custom font-bold uppercase tracking-widest">{spec.label}</span>
                          <span className="text-lg font-bold text-dark-custom">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-between gap-4">
                      <button 
                        onClick={() => setSelectedFleet(fleet)}
                        className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-hover transition-all text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        Lihat Detail Lebih Lanjut
                      </button>
                      <button className="p-3 rounded-xl border border-border text-primary hover:bg-primary/5 transition-colors">
                        <Share2 size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Tronton / Trailer Special Card (Static for Variety) */}
              <div className="bg-dark-custom rounded-3xl overflow-hidden border border-dark-custom flex flex-col md:flex-row group hover:shadow-2xl transition-all duration-500 lg:col-span-2 relative text-white">
                <div className="absolute top-0 right-0 p-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="md:w-1/3 relative overflow-hidden h-64 md:h-auto">
                   <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAzaAk47IV7y2kuqBfM54WGT4ogmnHKTJeu8_2EZ5VQQmdVS84vaOXwXYmIeygcCo2XKYHkQIFf1rDPQFLojgoFlYYxDMmnQZ_VNxRA_K1vC5VCO3iLqZzls7BHfk939fmE2rnYIt--lLhHDlScoBgj8_PULpCeMAWtZRqmtlMxE-0T2S42A1K8Vsfrq1MXcsJ_PHkZ2PosKdWzoFT9nmHkO_yLiY8WrW28AszkDmHxuWyOE1jG29zr7X9B6T3Zz_FAg4Jjzy9DaTM')" }}></div>
                   <div className="absolute inset-0 bg-gradient-to-r from-dark-custom to-transparent md:bg-gradient-to-t"></div>
                </div>
                <div className="md:w-2/3 p-8 flex flex-col relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-3xl font-extrabold text-white">Tronton / Trailer</h4>
                      <p className="text-primary font-bold text-sm">Heavy Cargo Expert</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                     {[
                       { label: "Kapasitas Maks", value: "30+ Ton" },
                       { label: "Dimensi", value: "12m+ Length" },
                       { label: "Konfigurasi", value: "10 Roda" },
                       { label: "Penggunaan", value: "Inter Island" }
                     ].map((spec, i) => (
                       <div key={i} className="flex flex-col gap-1">
                          <span className="text-[10px] text-white/50 font-bold uppercase tracking-widest">{spec.label}</span>
                          <span className="text-lg font-bold text-white">{spec.value}</span>
                       </div>
                     ))}
                  </div>
                  <p className="text-white/70 mb-8 line-clamp-2 max-w-2xl">
                    Ideal untuk pengiriman barang curah, konstruksi, atau distribusi skala besar antar wilayah dengan efisiensi biaya per tonase terbaik.
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-4">
                    <button className="bg-white text-dark-custom px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors text-sm">
                      Lihat Detail Spesifikasi Alat Berat
                    </button>
                    <button className="p-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-colors">
                      <Share2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               {[
                 { icon: UserCheck, title: "Unit Terawat & Muda", desc: "Semua armada kami melalui pengecekan rutin dan memiliki umur kendaraan maksimal 5 tahun." },
                 { icon: Target, title: "GPS Tracking Aktif", desc: "Setiap unit dilengkapi GPS real-time yang terintegrasi dengan dashboard klien bisnis kami." },
                 { icon: Headphones, title: "Driver Profesional", desc: "Pengemudi tersertifikasi dengan pengetahuan rute dan SOP keamanan barang yang ketat." }
               ].map((feature, i) => (
                 <div key={i} className="flex flex-col items-center text-center group">
                   <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm group-hover:shadow-primary/20 group-hover:bg-primary group-hover:text-white">
                     <feature.icon size={32} />
                   </div>
                   <h5 className="text-xl font-bold mb-3 text-dark-custom">{feature.title}</h5>
                   <p className="text-muted-custom">{feature.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
            <h4 className="text-3xl md:text-5xl font-black mb-6">Butuh Penawaran Khusus Korporasi?</h4>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Kami menyediakan skema kerja sama kontrak dengan harga yang lebih kompetitif untuk kebutuhan logistik berkelanjutan.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/ftl" suppressHydrationWarning className="bg-white text-primary px-10 py-4 rounded-xl font-bold hover:bg-[#fbf9f9] transition-all hover:-translate-y-1 shadow-xl">
                Hubungi Tim Sales
              </Link>
              <button className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors">
                Download Rate Card
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedFleet && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFleet(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-5xl max-h-[90vh] overflow-hidden bg-white rounded-3xl shadow-2xl outline-none flex flex-col md:flex-row"
            >
                {/* Left Side: Image & Key Info - 40% width */}
                <div className="md:w-2/5 relative h-64 md:h-auto bg-dark-custom text-white flex flex-col justify-between p-8 overflow-hidden">
                    <div 
                        className="absolute inset-0 bg-cover bg-center opacity-60" 
                        style={{ backgroundImage: `url('${selectedFleet.image}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-custom via-dark-custom/50 to-transparent"></div>
                    
                    <div className="relative z-10">
                         <div className="inline-block px-3 py-1 bg-primary rounded-lg text-xs font-bold mb-4 shadow-lg">{selectedFleet.tag || "PILIHAN TERBAIK"}</div>
                         <h2 className="text-3xl md:text-4xl font-black leading-tight mb-2">{selectedFleet.title}</h2>
                         <p className="text-white/70 font-medium text-lg">{selectedFleet.subtitle}</p>
                    </div>

                    <div className="relative z-10 mt-auto hidden md:block">
                         <div className="flex gap-4 mb-6">
                            <div className="bg-white/10 backdrop-blur p-3 rounded-xl border border-white/10 flex-1">
                                <div className="text-xs text-white/50 uppercase tracking-wider font-bold mb-1">Max Load</div>
                                <div className="text-xl font-bold">{selectedFleet.specs[0].value}</div>
                            </div>
                            <div className="bg-white/10 backdrop-blur p-3 rounded-xl border border-white/10 flex-1">
                                <div className="text-xs text-white/50 uppercase tracking-wider font-bold mb-1">Volume</div>
                                <div className="text-xl font-bold">{selectedFleet.specs[2].value}</div>
                            </div>
                         </div>
                         <Link href="/ftl" className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-hover hover:-translate-y-1 transition-all shadow-lg shadow-primary/20">
                            Book Armada Ini
                            <Truck size={18} />
                         </Link>
                    </div>
                </div>

                {/* Right Side: Details & Specs - 60% width */}
                <div className="md:w-3/5 overflow-y-auto p-8 bg-white relative">
                    <button 
                       onClick={() => setSelectedFleet(null)}
                       className="absolute top-6 right-6 z-20 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-dark-custom hover:bg-gray-200 transition-colors"
                    >
                      <X size={20} />
                    </button>

                    <div className="space-y-8 mt-4">
                         <div>
                            <h3 className="text-lg font-bold text-dark-custom mb-3 flex items-center gap-2">
                                <Info size={18} className="text-primary" /> Deskripsi
                            </h3>
                            <p className="text-muted-custom leading-relaxed">
                                {selectedFleet.description || "Hubungi kami untuk informasi detail mengenai spesifikasi teknis dan ketersediaan unit ini."}
                            </p>
                         </div>

                         <div>
                            <h3 className="text-lg font-bold text-dark-custom mb-4">Spesifikasi Lengkap</h3>
                            <div className="grid grid-cols-2 gap-4">
                                 {selectedFleet.specs.map((spec: any, i: number) => (
                                     <div key={i} className="p-3 bg-light-custom rounded-xl border border-border">
                                         <span className="text-xs text-muted-custom uppercase tracking-wide block mb-1">{spec.label}</span>
                                         <span className="font-bold text-dark-custom block">{spec.value}</span>
                                     </div>
                                 ))}
                            </div>
                         </div>

                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div>
                               <h3 className="text-sm font-bold uppercase tracking-widest text-dark-custom mb-4">Keunggulan</h3>
                               <ul className="space-y-3">
                                   {selectedFleet.features?.map((feature: string, i: number) => (
                                       <li key={i} className="flex items-start gap-2 text-sm text-muted-custom">
                                           <div className="mt-0.5 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                                              <Check size={12} strokeWidth={3} />
                                           </div>
                                           {feature}
                                       </li>
                                   ))}
                               </ul>
                            </div>
                            <div>
                               <h3 className="text-sm font-bold uppercase tracking-widest text-dark-custom mb-4">Cocok Untuk</h3>
                               <div className="flex flex-wrap gap-2">
                                   {selectedFleet.cocokUntuk?.map((item: string, i: number) => (
                                       <span key={i} className="px-3 py-1.5 bg-gray-100 text-dark-custom text-xs font-bold rounded-lg">
                                           {item}
                                       </span>
                                   ))}
                               </div>
                            </div>
                         </div>
                         
                         <div className="pt-6 border-t border-border space-y-4">
                            {/* Mobile Action Button */}
                            <div className="block md:hidden">
                                <Link href="/ftl" className="w-full bg-primary text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-hover shadow-lg shadow-primary/20">
                                    Book Armada Ini
                                    <Truck size={18} />
                                </Link>
                            </div>

                            <button className="w-full bg-transparent border-2 border-border text-muted-custom font-bold py-3 rounded-xl hover:bg-light-custom hover:text-dark-custom transition-all flex items-center justify-center gap-2">
                                <Share2 size={18} />
                                Download Spesifikasi PDF
                            </button>
                         </div>
                    </div>
                </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

