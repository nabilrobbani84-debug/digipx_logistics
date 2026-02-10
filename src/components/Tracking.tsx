import Link from 'next/link';

export default function Tracking() {
  return (
    <section className="bg-gradient-to-r from-primary to-rose-600 py-20 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/pattern.png')] opacity-10"></div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left w-full md:w-1/3">
              <h2 className="text-3xl font-bold mb-2">Lacak Paket Anda</h2>
              <p className="text-rose-100">Masukkan nomor resi untuk melihat status terkini.</p>
            </div>
            
            <div className="w-full md:w-2/3 bg-white rounded-xl p-2 flex shadow-lg transform transition-transform hover:scale-[1.02]">
              <input 
                type="text" 
                placeholder="Contoh: DPX-12345678" 
                className="flex-1 p-4 outline-none text-gray-700 bg-transparent"
              />
              <button className="btn btn-primary px-8 py-3 rounded-lg shadow-md">
                Lacak Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
