import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-rose-50 to-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 z-10 relative">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-rose-600 uppercase bg-rose-100 rounded-full">
              Logistik Digital Generasi Baru
            </span>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900">
              Solusi Logistik <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-600 relative">
                Digital
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-rose-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5 L 100 0 Q 50 5 0 0 Z" fill="currentColor" />
                </svg>
              </span> <br/>
              Terpercaya
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Nikmati pengalaman pengiriman barang yang aman, transparan, dan super cepat dengan dukungan armada terlengkap untuk semua skala bisnis Anda.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="btn btn-primary px-8 py-3 text-lg shadow-xl shadow-rose-200 hover:shadow-2xl hover:shadow-rose-300 transition-all">
                Mulai Kirim Sekarang
              </button>
              <button className="btn btn-secondary px-8 py-3 text-lg">
                Lihat Pricelist
              </button>
            </div>

            <div className="pt-8 border-t border-gray-200 mt-8">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Trusted By</p>
              <div className="flex gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Placeholders for partner logos */}
                 <span className="font-bold text-xl text-gray-400">E-COMMERCE</span>
                 <span className="font-bold text-xl text-gray-400">RETAIL</span>
                 <span className="font-bold text-xl text-gray-400">MFG</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-rose-200 to-transparent rounded-[2rem] transform rotate-3 scale-95 opacity-50 blur-2xl"></div>
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white transform transition hover:scale-[1.01] duration-500">
              <Image 
                src="/images/hero.png" 
                alt="Truck on highway" 
                width={800} 
                height={600} 
                className="w-full h-auto object-cover"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce hover:pause">
               <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">✓</div>
               <div>
                  <p className="text-sm text-gray-500 font-medium">Pengiriman</p>
                  <p className="text-lg font-bold text-gray-900">Tepat Waktu</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
