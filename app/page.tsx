"use client";

import React from "react";

export default function HomePage() {
  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: "#0f172a",
          color: "#fff",
          padding: "20px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
        }}
      >
        <h2 style={{ fontWeight: "bold" }}>Estudio Jurídico</h2>
        <nav style={{ display: "flex", gap: "20px" }}>
          <a href="/" style={{ color: "#fff", textDecoration: "none" }}>Inicio</a>
          <a href="/contact" style={{ color: "#fff", textDecoration: "none" }}>Contacto</a>
          <a href="#servicios" style={{ color: "#fff", textDecoration: "none" }}>Servicios</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        style={{
          backgroundImage: "url('/abogado.jpg')", // Imagen en carpeta public
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          textAlign: "center",
          paddingTop: "80px", // espacio por el header fijo
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            padding: "50px",
            borderRadius: "12px",
            maxWidth: "800px",
          }}
        >
          <h1 style={{ fontSize: "3rem", fontWeight: "bold", marginBottom: "20px" }}>
            Asesoría Legal y Tributaria
          </h1>
          <p style={{ fontSize: "1.3rem", marginBottom: "30px", lineHeight: "1.6" }}>
            Soluciones integrales para empresas y personas. Confianza, ética y excelencia.
          </p>
          <button
            style={{
              background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
              color: "#fff",
              border: "none",
              padding: "14px 28px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: "bold",
            }}
            onClick={() => (window.location.href = "/contact")}
          >
            Contáctanos
          </button>
        </div>
      </section>

      {/* Servicios */}
      <section
        id="servicios"
        style={{
          maxWidth: "1000px",
          margin: "50px auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        <div style={{ background: "#fff", padding: "25px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#0f172a", marginBottom: "10px" }}>Derecho Corporativo</h3>
          <p style={{ color: "#475569" }}>Constitución de sociedades, contratos y representación legal.</p>
        </div>
        <div style={{ background: "#fff", padding: "25px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#0f172a", marginBottom: "10px" }}>Tributario</h3>
          <p style={{ color: "#475569" }}>Planificación fiscal, optimización patrimonial y asesoría internacional.</p>
        </div>
        <div style={{ background: "#fff", padding: "25px", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#0f172a", marginBottom: "10px" }}>Contabilidad</h3>
          <p style={{ color: "#475569" }}>Outsourcing contable, remuneraciones y cumplimiento tributario.</p>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#0f172a",
          color: "#fff",
          textAlign: "center",
          padding: "20px",
          marginTop: "50px",
        }}
      >
        <p>© 2026 Estudio Jurídico | Todos los derechos reservados</p>
        <p>Tel: +56 9 1234 5678 | contacto@estudiojuridico.cl</p>
      </footer>
    </div>
  );
}