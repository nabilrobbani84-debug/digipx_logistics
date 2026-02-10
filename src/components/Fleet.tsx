import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const fleets = [
  { name: 'CDE (Engkel)', capacity: '2 Ton', img: '/images/fleet1.png' },
  { name: 'CDD (Double)', capacity: '4 Ton', img: '/images/fleet2.png' },
  { name: 'FUSO', capacity: '7-15 Ton', img: '/images/fleet1.png' }, // reusing
  { name: 'WINGBOX', capacity: '20 Ton', img: '/images/fleet2.png' }, // reusing
  { name: 'TRONTON', capacity: '25-30 Ton', img: '/images/fleet1.png' } // reusing
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-gray-50">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <span className="section-subtitle">Armada Pilihan</span>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Kendaraan Tangguh untuk Berbagai Muatan</h2>
            <p className="text-gray-500">Kami menyediakan berbagai pilihan kendaraan dari mobil box kecil hingga truk besar untuk mendukung logistik industri Anda.</p>
          </div>
          <Link href="#" className="hidden md:flex items-center text-primary font-semibold hover:gap-2 transition-all mt-6 md:mt-0">
            Semua Spesifikasi <ArrowRight size={16} className="ml-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {fleets.map((fleet, idx) => (
            <div key={idx} className="relative group rounded-xl overflow-hidden shadow-lg h-72 cursor-pointer">
              <Image 
                src={fleet.img} 
                alt={fleet.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-xs font-semibold bg-primary px-2 py-0.5 rounded mb-2 inline-block shadow-sm">Kapasitas {fleet.capacity}</span>
                <h3 className="text-xl font-bold text-white group-hover:text-rose-200 transition-colors">{fleet.name}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link href="#" className="btn btn-secondary w-full">Lihat Semua Spesifikasi</Link>
        </div>
      </div>
    </section>
  );
}
