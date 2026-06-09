const audiencias = [
  { emoji: "🚀", title: "Emprendedores", desc: "Buscan una fuente adicional de ingresos." },
  { emoji: "💼", title: "Profesionales", desc: "Desean diversificar sus ingresos." },
  { emoji: "👨‍👩‍👧‍👦", title: "Padres de familia", desc: "Quieren generar ingresos desde casa." },
  { emoji: "🛒", title: "Consumidores inteligentes", desc: "Prefieren obtener beneficios por compras que ya realizan." },
];

export default function ParaQuien() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">¿Para quién es esta oportunidad?</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {audiencias.map((a) => (
            <div
              key={a.title}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition text-center"
            >
              <span className="text-5xl">{a.emoji}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-4">{a.title}</h3>
              <p className="text-gray-500 mt-2">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
