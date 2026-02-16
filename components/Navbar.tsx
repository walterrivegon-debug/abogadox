import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#222" }}>
      <Link href="/" style={{ marginRight: "1rem", color: "#fff" }}>Inicio</Link>
      <Link href="/about" style={{ marginRight: "1rem", color: "#fff" }}>Sobre mí</Link>
      <Link href="/services" style={{ marginRight: "1rem", color: "#fff" }}>Servicios</Link>
      <Link href="/contact" style={{ color: "#fff" }}>Contacto</Link>
    </nav>
  );
}