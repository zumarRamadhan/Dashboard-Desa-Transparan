import RealisasiChart from '@/src/components/admin/RealisasiChart';

export default function AdminDashboard() {
  const stats = [
    { label: 'Total Dana Desa', value: 'Rp 1.2 M', color: 'bg-blue-600' },
    { label: 'Proyek Aktif', value: '12', color: 'bg-purple-600' },
    { label: 'Laporan Masuk', value: '45', color: 'bg-emerald-600' },
    { label: 'Menunggu Verifikasi', value: '3', color: 'bg-amber-600' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className={`${stat.color} p-6 rounded-xl shadow-lg`}>
            <p className="text-sm opacity-80">{stat.label}</p>
            <h3 className="text-2xl font-bold">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="bg-[#0f172a] p-6 rounded-xl border border-slate-800">
        <h3 className="text-lg font-medium mb-4">Grafik Realisasi Anggaran</h3>
        <div className="h-64 w-full">
          <RealisasiChart />
        </div>
      </div>
    </div>
  );
}