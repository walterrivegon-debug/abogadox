"use client";

import React from "react";

export default function ContactPage() {
  return (
    <main
      style={{
        padding: "40px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: "#0f172a", // azul oscuro elegante
        minHeight: "100vh",
      }}
    >
      <section
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "#ffffff",
          padding: "40px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          color: "#1e293b",
        }}
      >
        <h1
          style={{
            marginBottom: "15px",
            color: "#0f172a",
            fontSize: "2rem",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Contáctanos
        </h1>
        <p
          style={{
            marginBottom: "30px",
            color: "#475569",
            textAlign: "center",
            fontSize: "1.1rem",
          }}
        >
          Déjanos tus datos y te responderemos lo antes posible.
        </p>
        <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label
              htmlFor="nombre"
              style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
            >
              Nombre completo
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Juan Pérez"
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "1rem",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="email"
              style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
            >
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="juanperez@example.com"
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "1rem",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="telefono"
              style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
            >
              Teléfono
            </label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              placeholder="+56 9 1234 5678"
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "1rem",
              }}
            />
          </div>

          <div>
            <label
              htmlFor="mensaje"
              style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}
            >
              Mensaje
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              placeholder="Escribe tu consulta aquí..."
              required
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "1rem",
                minHeight: "150px",
                resize: "vertical",
              }}
            ></textarea>
          </div>

          <button
            type="submit"
            style={{
              background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
              color: "#fff",
              border: "none",
              padding: "14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1.1rem",
              fontWeight: "bold",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(90deg, #1d4ed8, #1e40af)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.background =
                "linear-gradient(90deg, #2563eb, #1d4ed8)")
            }
          >
            Enviar
          </button>
        </form>
      </section>
    </main>
  );
}