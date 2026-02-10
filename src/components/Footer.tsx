import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter, Hexagon, ArrowRight, Send } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark-custom text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container relative z-10 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Brand - Span 4 columns */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="relative w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300">
                 <Hexagon className="w-6 h-6 text-primary fill-primary/20 transform group-hover:rotate-12 transition-transform duration-500 stroke-[3px]" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-white leading-none">DigiPX</span>
                <span className="text-[10px] font-bold tracking-widest text-white/40 uppercase">Logistics</span>
              </div>
            </Link>
            <p className="text-white/60 leading-relaxed text-sm max-w-sm">
              Kami adalah partner logistik digital yang berkomitmen memberikan kemudahan pengiriman bagi pelaku bisnis di Indonesia dengan teknologi terdepan.
            </p>
            <div className="flex gap-3 pt-2">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 hover:bg-primary border border-white/10 hover:border-primary flex items-center justify-center transition-all duration-300 text-white hover:scale-110 hover:shadow-lg hover:shadow-primary/20 group">
                  <Icon size={18} className="group-hover:fill-white/20" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links - Span 2 columns each */}
          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 inline-block">Layanan</h4>
            <ul className="space-y-3 text-sm text-white/60">
              {[
                { label: "Pengiriman Reguler", href: "/#reguler" },
                { label: "Layanan Instant", href: "/#instant" },
                { label: "Same Day Delivery", href: "/#sameday" },
                { label: "Sewa Truk FTL", href: "/ftl" }
              ].map((item, i) => (
                <li key={i}>
                  <Link href={item.href} suppressHydrationWarning className="flex items-center gap-2 hover:text-primary transition-all hover:translate-x-1 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-primary transition-colors"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 inline-block">Perusahaan</h4>
             <ul className="space-y-3 text-sm text-white/60">
              {[
                { label: "Tentang Kami", href: "/#tentang" },
                { label: "Armada", href: "/fleet" },
                { label: "Karir", href: "#" },
                { label: "Kebijakan Privasi", href: "#" }
              ].map((item, i) => (
                <li key={i}>
                   <Link href={item.href} suppressHydrationWarning className="flex items-center gap-2 hover:text-primary transition-all hover:translate-x-1 group">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-primary transition-colors"></span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact - Span 4 columns */}
          <div className="lg:col-span-4">
            <h4 className="text-lg font-bold mb-6 text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60 inline-block">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Dapatkan update terbaru mengenai promo dan berita logistik kami.</p>
            <div className="relative mb-8">
               <input 
                 type="email" 
                 placeholder="Alamat email anda" 
                 className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:border-primary focus:bg-white/10 transition-colors outline-none text-sm pr-12"
               />
               <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-white hover:text-primary transition-colors shadow-lg shadow-primary/20">
                 <Send size={14} />
               </button>
            </div>
            
            <h5 className="text-sm font-bold text-white mb-4">Kontak Cepat</h5>
             <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-4 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors">
                <MapPin size={20} className="text-primary mt-0.5 shrink-0" />
                <span className="leading-snug">Jl. Jendral Sudirman No. 123, SCBD, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-colors">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="font-medium hover:text-white transition-colors cursor-pointer">support@digipx.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© 2024 DigiPX Ekspedisi. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
