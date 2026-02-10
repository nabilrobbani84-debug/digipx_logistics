import { Hexagon } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="container flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 flex items-center justify-center bg-transparent">
             <Hexagon className="w-8 h-8 text-primary fill-primary/20 transform rotate-12 transition-transform group-hover:rotate-45" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-black">DigiPX</span>
        </Link>
        
        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#services" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Layanan</Link>
          <Link href="/fleet" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Armada</Link>
          <Link href="#about" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Tentang Kami</Link>
        </div>

        {/* Action */}
        <div>
          <Link href="/tracking" className="btn btn-primary bg-gradient-to-r from-primary to-rose-600 shadow-md hover:shadow-lg transform transition hover:-translate-y-0.5">
            Cek Resi
          </Link>
        </div>
      </div>
    </nav>
  );
}
