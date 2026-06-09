const items = [
  { icon: "💚", title: "PRODUCTOS DE CALIDAD ABSOLUTA", desc: "568 productos naturales con relación calidad-precio competitiva" },
  { icon: "💰", title: "SIN INVERSIÓN INICIAL", desc: "Registro gratuito, sin compras obligatorias mensuales" },
  { icon: "🌍", title: "EMPRESA GLOBAL SÓLIDA", desc: "27 países, 5 años en Colombia, crecimiento 80%" },
  { icon: "📈", title: "SISTEMA JUSTO DE PUNTOS", desc: "PV claros y transparentes para calcular comisiones" },
  { icon: "👥", title: "COMPAÑÍA Y COMUNIDAD", desc: "Centro de Educación con 6% PV dedicado a tu formación" },
  { icon: "🏆", title: "MÚLTIPLES NIVELES DE GANANCIA", desc: "8 grados + Maestrías hasta Imperial Master" },
  { icon: "✅", title: "SIN NECESIDAD DE INVENTARIO", desc: "No requieres almacenar productos, todo se maneja digitalmente" },
  { icon: "✅", title: "SIN COMPRAS OBLIGATORIAS", desc: "Sin presiones ni exigencias de compra mensual" },
  { icon: "✅", title: "NEGOCIO DIGITAL Y ESCALABLE", desc: "Crece desde cualquier lugar, sin límites geográficos" },
  { icon: "✅", title: "COMPATIBLE CON OTRAS ACTIVIDADES", desc: "Ideal como ingreso extra sin dejar tu trabajo actual" },
  { icon: "✅", title: "INGRESOS A LARGO PLAZO", desc: "Construye un flujo de ingresos recurrente y sostenible" },
];

export default function Beneficios() {
  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">¿Por qué Atomy es Diferente?</h2>
          <p className="mt-3 text-gray-600 max-w-3xl mx-auto">
            Cada vez que tú o las personas afiliadas a tu organización realizan compras, se acumulan puntos dentro de la red.
            Estos puntos pueden dar acceso a bonificaciones y comisiones de acuerdo con las políticas de compensación de Atomy.
          </p>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="border border-gray-100 p-5 rounded-xl shadow-sm hover:shadow-md transition bg-white"
            >
              <span className="text-3xl">{item.icon}</span>
              <h3 className="font-bold text-gray-900 text-sm mt-3 mb-1">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
