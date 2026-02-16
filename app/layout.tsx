import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Mi Web",
  description: "Sitio creado con Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main style={{ padding: "2rem" }}>
          {children}
        </main>
      </body>
    </html>
  );
}