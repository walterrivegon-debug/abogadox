import Link from "next/link";

export default function ServicesPage() {
  const services = [
    { title: "Asesoría legal general", desc: "Orientación sobre derechos y obligaciones.", href: "/services/asesoria-legal", icon: "⚖️" },
    { title: "Contratos", desc: "Redacción y revisión de contratos.", href: "/services/contratos", icon: "📄" },
    { title: "Juicios", desc: "Representación en tribunales civiles, penales o laborales.", href: "/services/juicios", icon: "🏛️" },
    { title: "Derecho de familia", desc: "Divorcios, pensiones alimenticias, custodia de hijos.", href: "/services/familia", icon: "👨‍👩‍👧" },
    { title: "Derecho laboral", desc: "Conflictos entre empleadores y trabajadores.", href: "/services/laboral", icon: "💼" },
    { title: "Derecho penal", desc: "Defensa en casos de delitos.", href: "/services/penal", icon: "🔒" },
    { title: "Derecho civil", desc: "Herencias, propiedades, deudas, daños y perjuicios.", href: "/services/civil", icon: "📜" },
    { title: "Derecho comercial", desc: "Constitución de sociedades, asesoría a empresas.", href: "/services/comercial", icon: "🏢" },
    { title: "Mediación", desc: "Soluciones alternativas sin llegar a juicio.", href: "/services/mediacion", icon: "🤝" },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-900">Servicios legales</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div 
            key={index} 
            className="bg-white shadow-xl rounded-lg p-6 hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <div className="text-5xl mb-4">{service.icon}</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">{service.title}</h2>
            <p className="text-gray-700 mb-4">{service.desc}</p>
            <Link 
              href={service.href} 
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Ver más
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}