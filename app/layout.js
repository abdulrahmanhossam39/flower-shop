import Link from "next/link";
import "./globals.css";

export const metadata = { title: "محل زهور" };

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <header>
          <Link href="/" className="logo">🌸 زهور الربيع</Link>
          <nav>
            <Link href="/bouquets">Bouquets</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
