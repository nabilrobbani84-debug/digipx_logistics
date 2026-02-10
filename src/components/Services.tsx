import { Truck, Zap, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    icon: Truck,
    title: "Pengiriman Reguler",
    desc: "Solusi pengiriman terjadwal dan efisien ke seluruh wilayah Indonesia dengan sistem pelacakan real-time.",
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: Zap,
    title: "Layanan Instant",
    desc: "Kirim sekarang, sampai sekarang. Pilihan tepat untuk dokumen atau paket mendesak di area perkotaan.",
    color: "bg-yellow-50 text-yellow-600"
  },
  {
    icon: Clock,
    title: "Same Day Delivery",
    desc: "Pengiriman di hari yang sama dengan biaya kompetitif. Solusi cerdas untuk bisnis retail dan F&B Anda.",
    color: "bg-green-50 text-green-600"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-subtitle">Layanan Kami</span>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Pengiriman Tanpa Batas</h2>
          <p className="text-gray-500">Pilih layanan yang sesuai dengan kebutuhan bisnis Anda, dari reguler hingga instant.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div key={idx} className="group p-8 bg-white border border-gray-100 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 mb-6 leading-relaxed">{service.desc}</p>
                <Link href="#" className="inline-flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  Selengkapnya <ArrowRight size={16} className="ml-1 opacity-0 w-0 group-hover:w-auto group-hover:opacity-100 transition-all" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
