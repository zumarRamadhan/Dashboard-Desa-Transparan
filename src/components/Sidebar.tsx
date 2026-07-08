import { LayoutDashboard, FileText, BarChart3, AlertCircle, Settings, ClipboardList } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar() {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
    { name: 'Data APBDes', icon: FileText, path: '/admin/apbdes' },
    { name: 'Proyek Pembangunan', icon: ClipboardList, path: '/admin/proyek' },
    { name: 'Laporan & Audit', icon: BarChart3, path: '/admin/laporan' },
    { name: 'Aspirasi Warga', icon: AlertCircle, path: '/admin/aspirasi' },
    { name: 'Pengaturan', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="w-64 h-screen bg-[#0f172a] text-white p-5 fixed left-0 top-0">
      <h1 className="text-xl font-bold mb-10 text-blue-400">Desa Transparan</h1>
      <nav className="space-y-4">
        {menuItems.map((item) => (
          <Link href={item.path} key={item.name} className="flex items-center gap-3 p-3 hover:bg-slate-800 rounded-lg transition">
            <item.icon size={20} />
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}