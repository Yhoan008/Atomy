export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          ¿Listo para Transformar tu Consumo en Ingresos?
        </h2>
        <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
          Únete a más de 96,000 miembros activos en Colombia que ya están ganando con Atomy
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#"
            className="bg-white text-primary-600 hover:bg-gray-100 font-bold px-10 py-4 rounded-full transition shadow-xl"
          >
            🎯 ¡Regístrate Gratis Ahora!
          </a>
          <a
            href="#"
            className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-10 py-4 rounded-full transition"
          >
            📞 Hablar por WhatsApp
          </a>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-primary-100">
          <span className="flex items-center gap-1">✓ Registro en 2 minutos</span>
          <span className="flex items-center gap-1">✓ Sin compromiso</span>
          <span className="flex items-center gap-1">✓ Soporte inmediato</span>
        </div>
      </div>
    </section>
  );
}
