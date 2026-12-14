'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Dashboard' },
  { href: '/admin/news', label: 'Berita' },
  { href: '/admin/umkm', label: 'UMKM' },
  { href: '/admin/potentials', label: 'Potensi Desa' },
  { href: '/admin/agenda', label: 'Agenda' },
  { href: '/admin/galeri', label: 'Galeri' },
  { href: '/admin/dokumen', label: 'Dokumen' },
  { href: '/admin/profil', label: 'Profil Nagari' },
  { href: '/admin/data-wilayah', label: 'Data Wilayah' },
  { href: '/admin/transparansi-dana', label: 'Transparansi Dana' },
  { href: '/admin/kontak', label: 'Pesan Masuk' },
  { href: '/admin/keamanan', label: 'Pemeriksaan Keamanan' },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/admin/login') {
    return children;
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'var(--font-sans)' }}>
      <aside style={{ width: '240px', flexShrink: 0, backgroundColor: '#0d2e22', color: '#ffffff', padding: '1.5rem 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', fontWeight: 'bold', fontSize: '1.1rem', borderBottom: '1px solid rgba(255,255,255,0.15)', marginBottom: '1rem' }}>
          Admin Nagari
        </div>
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {NAV_ITEMS.map(item => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  padding: '0.65rem 1.5rem',
                  color: active ? '#ffffff' : 'rgba(255,255,255,0.7)',
                  backgroundColor: active ? 'rgba(255,255,255,0.12)' : 'transparent',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: active ? 'bold' : 'normal',
                  borderLeft: active ? '3px solid #d4af37' : '3px solid transparent',
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={handleLogout}
          style={{ margin: '1rem 1.5rem 0 1.5rem', padding: '0.6rem', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 'bold' }}
        >
          Logout
        </button>
      </aside>
      <main style={{ flex: 1, backgroundColor: '#f9fafb', minHeight: '100vh', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  );
}
