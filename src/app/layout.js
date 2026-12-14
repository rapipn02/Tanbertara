import "./globals.css";
import { NavigationWrapper } from "@/components/NavigationWrapper";

export const metadata = {
  title: "Nagari Tanjuang Baringin Utara | Resmi Portal Pasaman",
  description: "Portal Resmi Nagari Tanjuang Baringin Utara, Kecamatan Lubuk Sikaping, Kabupaten Pasaman. Informasi pelayanan publik, berita terbaru, potensi alam, dan perkembangan ekonomi UMKM.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <NavigationWrapper>
          {children}
        </NavigationWrapper>
      </body>
    </html>
  );
}
