export default function Stats() {
  const stats = [
    { value: "10k+", label: "Pengiriman Selesai" },
    { value: "500+", label: "Mitra Armada" },
    { value: "99%", label: "Kepuasan Client" },
    { value: "24/7", label: "Dukungan CS" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          {stats.map((stat, i) => (
            <div key={i} className="p-4 flex flex-col items-center justify-center space-y-2">
              <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary to-rose-400">
                {stat.value}
              </h3>
              <p className="text-gray-400 font-semibold uppercase tracking-widest text-xs md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
