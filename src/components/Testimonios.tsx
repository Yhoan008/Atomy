import testimonialImg from "../assets/images.jpg";

const testimonios = [
  {
    nombre: "María G.",
    grado: "Sales Master, Medellín",
    texto: "Desde que me uní a Atomy, he mejorado mi salud con los productos y genero ingresos extra afiliando a mi red. ¡Lo mejor es que no tuve que invertir nada!",
  },
  {
    nombre: "Carlos R.",
    grado: "Diamond Master, Bogotá",
    texto: "Los PV son transparentes. Sé exactamente cuánto gano cada semana. Mi equipo de 50 personas crece mes a mes.",
  },
  {
    nombre: "Ana P.",
    grado: "Agente Especial, Cali",
    texto: "Probé muchos MLM pero Atomy es genuino. Productos reales, precios reales, pagos reales.",
  },
];

export default function Testimonios() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Personas como tú están transformando sus vidas
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonios.map((t, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonialImg}
                  alt={t.nombre}
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-gray-900">{t.nombre}</p>
                  <p className="text-sm text-primary-500">{t.grado}</p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed italic">"{t.texto}"</p>
              <div className="mt-3 flex text-yellow-400 text-sm">★★★★★</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
