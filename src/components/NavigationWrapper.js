'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';

export function NavigationWrapper({ children }) {
  const pathname = usePathname();
  
  // Periksa apakah ini halaman admin (termasuk login, dashboard, dll)
  const isAdmin = pathname && pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar />}
      <main style={{ minHeight: "80vh", paddingTop: "0px" }}>{children}</main>
      {!isAdmin && <Footer />}
    </>
  );
}
