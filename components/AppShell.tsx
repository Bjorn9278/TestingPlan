import Link from 'next/link';
import { LayoutDashboard, Package, Truck, FileText, Users, Settings, LogOut } from 'lucide-react';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/orders', label: 'Orders', icon: Package },
  { href: '/transport', label: 'Transport orders', icon: Truck },
  { href: '/documents', label: 'Documents', icon: FileText },
  { href: '/employees', label: 'Employees', icon: Users },
  { href: '/settings', label: 'Settings', icon: Settings }
];

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">Bella Logistics<span>Operations Platform</span></div>
        <nav className="nav">
          {nav.map(item => {
            const Icon = item.icon;
            return <Link href={item.href} key={item.href}><Icon size={18} />{item.label}</Link>;
          })}
          <Link href="/login"><LogOut size={18} />Logout</Link>
        </nav>
      </aside>
      <main className="main">
        <header className="topbar">
          <input className="search" placeholder="Search orders, customers, products, UN/LOCODES..." />
          <div className="user"><span>Logged in as Operations</span><div className="avatar">BL</div></div>
        </header>
        <section className="content">{children}</section>
      </main>
    </div>
  );
}
