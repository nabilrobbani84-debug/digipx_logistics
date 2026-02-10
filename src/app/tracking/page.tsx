"use client";

import Link from "next/link";
import { 
  Search, 
  Menu, 
  QrCode, 
  Route, 
  Download, 
  MapPin, 
  Clock, 
  Globe, 
  Mail, 
  Phone, 
  Hexagon // Using Hexagon as a logo placeholder similar to user's SVG
} from 'lucide-react';

export default function TrackingPage() {
  return (
    <main className="min-h-screen bg-light-custom">
      {/* Header - Recreating the header from user code */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-2">
              <div className="text-primary">
                 {/* Replaced SVG with Hexagon for consistency, or I could use the exact SVG path if essential. Using Hexagon for now as it fits the "Digital" theme */}
                <Hexagon className="w-8 h-8 fill-transparent stroke-[3px]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-dark-custom">DigiPX</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#layanan" className="text-sm font-semibold hover:text-primary transition-colors">Layanan</Link>
              <Link href="#armada" className="text-sm font-semibold hover:text-primary transition-colors">Armada</Link>
              <Link href="#tentang" className="text-sm font-semibold hover:text-primary transition-colors">Tentang Kami</Link>
              <button className="bg-primary hover:bg-primary-hover text-white px-5 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                <Search size={18} />
                Cek Resi
              </button>
            </nav>
            
            <button className="md:hidden text-dark-custom">
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen">
        <section className="py-12 bg-white border-b border-border">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Lacak Pengiriman</h1>
              <p className="text-muted-custom">Pantau posisi paket Anda secara real-time dengan akurasi tinggi.</p>
            </div>
            
            <div className="bg-primary p-1 rounded-2xl shadow-2xl shadow-primary/20">
              <form className="flex flex-col md:flex-row bg-white rounded-[14px] overflow-hidden" onSubmit={(e) => e.preventDefault()}>
                <div className="flex-1 flex items-center px-6 py-4 border-b md:border-b-0 md:border-r border-border">
                  <QrCode className="text-primary mr-3" />
                  <input 
                    className="w-full border-none text-lg font-bold bg-transparent placeholder-muted-custom/50 text-dark-custom" 
                    placeholder="Masukkan Nomor Resi (e.g. DPX-8829102)" 
                    type="text" 
                    defaultValue="DPX-8829102"
                  />
                </div>
                <button className="bg-primary hover:bg-primary-hover text-white px-10 py-5 font-black text-lg transition-colors flex items-center justify-center gap-2">
                  <Search />
                  Cek Resi
                </button>
              </form>
            </div>
          </div>
        </section>

        <section className="py-12 bg-light-custom">
          <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Status Card */}
              <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-border shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-muted-custom mb-1">Status Terkini</div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>
                      <h2 className="text-2xl font-black text-dark-custom uppercase">Dalam Perjalanan</h2>
                    </div>
                  </div>
                  <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold">
                    Reguler Service
                  </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-border">
                  <div>
                    <p className="text-[10px] font-bold text-muted-custom uppercase mb-1">Resi</p>
                    <p className="font-bold text-dark-custom">DPX-8829102</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-custom uppercase mb-1">Pengirim</p>
                    <p className="font-bold text-dark-custom">Gudang Jakarta</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-custom uppercase mb-1">Penerima</p>
                    <p className="font-bold text-dark-custom">Budi Santoso</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-custom uppercase mb-1">Kota Tujuan</p>
                    <p className="font-bold text-dark-custom">Surabaya</p>
                  </div>
                </div>
              </div>

              {/* Estimate Card */}
              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl shadow-primary/20 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={36} /> {/* material schedule icon approx */}
                  <div className="text-xs font-bold uppercase tracking-widest opacity-80">Estimasi Tiba</div>
                </div>
                <div className="text-3xl font-black mb-1">15 Okt 2024</div>
                <div className="text-white/80 font-medium italic">Sebelum jam 18:00 WIB</div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h3 className="font-black text-lg flex items-center gap-2 text-dark-custom">
                  <Route className="text-primary" />
                  Riwayat Perjalanan
                </h3>
                <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1">Download Laporan</button>
              </div>
              
              <div className="p-8">
                <div className="space-y-0 relative">
                  {/* Item 1 */}
                  <div className="timeline-item relative flex gap-6 pb-12">
                    <div className="timeline-line-vertical flex flex-col items-center">
                      <div className="relative z-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center border-4 border-white ring-4 ring-primary/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                      </div>
                    </div>
                    <div className="flex-1">
                       <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                         <div>
                            <h4 className="font-black text-dark-custom text-lg">Paket Menuju Sortir Hub Surabaya</h4>
                            <p className="text-muted-custom mt-1 text-sm">Sedang dalam proses transit via Darat - Fleet: Fuso Wingbox (B 1234 PX)</p>
                         </div>
                         <div className="text-right shrink-0">
                            <div className="font-bold text-primary">13 Okt 2024</div>
                            <div className="text-xs font-semibold text-muted-custom">14:20 WIB</div>
                         </div>
                       </div>
                       <div className="mt-3 flex items-center gap-2 text-xs font-bold text-muted-custom bg-light-custom w-fit px-3 py-1 rounded-lg">
                          <MapPin size={14} />
                          Semarang, Jawa Tengah
                       </div>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="timeline-item relative flex gap-6 pb-12 opacity-70">
                    <div className="timeline-line-vertical flex flex-col items-center">
                      <div className="relative z-10 w-6 h-6 rounded-full bg-[#e5d2d6] flex items-center justify-center border-4 border-white"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                         <div>
                            <h4 className="font-bold text-dark-custom">Berangkat dari Hub Jakarta</h4>
                            <p className="text-muted-custom mt-1 text-sm">Paket telah diberangkatkan menuju destinasi selanjutnya.</p>
                         </div>
                         <div className="text-right shrink-0">
                            <div className="font-bold text-dark-custom">12 Okt 2024</div>
                            <div className="text-xs font-semibold text-muted-custom">21:15 WIB</div>
                         </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-xs font-bold text-muted-custom bg-light-custom w-fit px-3 py-1 rounded-lg">
                          <MapPin size={14} />
                          Jakarta Timur, DKI Jakarta
                       </div>
                    </div>
                  </div>

                   {/* Item 3 */}
                   <div className="timeline-item relative flex gap-6 pb-12 opacity-70">
                    <div className="timeline-line-vertical flex flex-col items-center">
                      <div className="relative z-10 w-6 h-6 rounded-full bg-[#e5d2d6] flex items-center justify-center border-4 border-white"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                         <div>
                            <h4 className="font-bold text-dark-custom">Proses Sortir Selesai</h4>
                            <p className="text-muted-custom mt-1 text-sm">Paket selesai disortir dan siap diberangkatkan.</p>
                         </div>
                         <div className="text-right shrink-0">
                            <div className="font-bold text-dark-custom">12 Okt 2024</div>
                            <div className="text-xs font-semibold text-muted-custom">10:05 WIB</div>
                         </div>
                      </div>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="timeline-item relative flex gap-6 opacity-70">
                    <div className="timeline-line-vertical flex flex-col items-center">
                      <div className="relative z-10 w-6 h-6 rounded-full bg-[#e5d2d6] flex items-center justify-center border-4 border-white"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                         <div>
                            <h4 className="font-bold text-dark-custom">Paket Diterima DigiPX</h4>
                            <p className="text-muted-custom mt-1 text-sm">Pickup oleh kurir DigiPX telah berhasil dilakukan.</p>
                         </div>
                         <div className="text-right shrink-0">
                            <div className="font-bold text-dark-custom">11 Okt 2024</div>
                            <div className="text-xs font-semibold text-muted-custom">16:45 WIB</div>
                         </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark-custom text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                 <div className="text-primary">
                    <Hexagon className="w-8 h-8 fill-transparent stroke-[3px]" />
                 </div>
                 <span className="text-2xl font-extrabold tracking-tight">DigiPX</span>
              </div>
              <p className="text-white/60 mb-6 leading-relaxed">
                 Kami adalah partner logistik digital yang berkomitmen memberikan kemudahan pengiriman bagi pelaku bisnis di Indonesia.
              </p>
              <div className="flex gap-4">
                 {[Globe, Mail, Phone].map((Icon, i) => (
                   <Link key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                     <Icon size={18} />
                   </Link>
                 ))}
              </div>
            </div>

            {[
              { title: "Layanan", links: ["Pengiriman Reguler", "Layanan Instant", "Same Day Delivery", "Sewa Truk FTL"] },
              { title: "Perusahaan", links: ["Tentang Kami", "Karir", "Blog Logistik", "Kebijakan Privasi"] }
            ].map((col, i) => (
              <div key={i}>
                 <h5 className="text-lg font-bold mb-6">{col.title}</h5>
                 <ul className="space-y-4 text-white/60">
                    {col.links.map((link, j) => (
                      <li key={j}><Link href="#" className="hover:text-primary transition-colors">{link}</Link></li>
                    ))}
                 </ul>
              </div>
            ))}

            <div>
              <h5 className="text-lg font-bold mb-6">Hubungi Kami</h5>
              <ul className="space-y-4 text-white/60">
                 <li className="flex gap-3">
                    <MapPin className="text-primary text-xl" size={20} />
                    <span className="text-sm">Jl. Jendral Sudirman No. 123, Jakarta Selatan, Indonesia</span>
                 </li>
                 <li className="flex gap-3">
                    <Mail className="text-primary text-xl" size={20} />
                    <span className="text-sm">support@digipx.com</span>
                 </li>
                 <li className="flex gap-3">
                    <Phone className="text-primary text-xl" size={20} />
                    <span className="text-sm">(021) 555-0123</span>
                 </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-white/40 text-sm">
             <p>© 2024 DigiPX Ekspedisi. Seluruh Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
