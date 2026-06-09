const faqs = [
  { q: "¿Cuánto cuesta unirme?", r: "¡Gratis! No hay membresías pagas ni inversiones iniciales." },
  { q: "¿Debo comprar productos obligatoriamente?", r: "No. Las compras son voluntarias, pero acumulas PV con cada compra." },
  { q: "¿Cómo se pagan las comisiones?", r: "Las comisiones generales se liquidan semanalmente (martes). La comisión de Maestría se paga el día 15 y 7 del cierre mensual." },
  { q: "¿Qué son los PV?", r: "Puntos de Valor asignados a cada producto para calcular comisiones y niveles de maestría." },
  { q: "¿Cuánto puedo ganar?", r: "Depende de tu esfuerzo. Los grados van desde Representante hasta Imperial Master, con porcentajes del 44% al 10% del total PV." },
  { q: "¿Atomy es legal en Colombia?", r: "Sí, Atomy Colombia SAS opera legalmente desde 2020 con más de 96,000 miembros activos." },
];

export default function FAQ() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Preguntas Frecuentes</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="bg-white rounded-xl shadow-sm border border-gray-100 group open:shadow-md transition"
            >
              <summary className="px-6 py-4 cursor-pointer flex items-center justify-between font-semibold text-gray-900 list-none">
                <span>❓ {faq.q}</span>
                <span className="text-primary-500 text-xl group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="px-6 pb-4 text-gray-600 leading-relaxed">{faq.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
