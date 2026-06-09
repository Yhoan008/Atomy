import heroImg from "../assets/descarga.jpg";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-primary-100 pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Transforma tu Consumo en <span className="text-primary-500">Ingresos Reales</span> con Atomy
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Con Atomy puedes acceder a productos de cuidado personal, nutrición y bienestar mientras construyes una red de consumo que te permite acumular puntos convertibles en dinero.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#"
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3.5 rounded-full transition shadow-lg shadow-primary-200"
            >
              ¡Únete Gratis Ahora!
            </a>
            <a
              href="#productos"
              className="border-2 border-primary-500 text-primary-500 hover:bg-primary-50 font-semibold px-8 py-3.5 rounded-full transition"
            >
              Ver Productos
            </a>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">✅ Sin membresías</span>
            <span className="flex items-center gap-1">✅ Sin inversión</span>
            <span className="flex items-center gap-1">✅ Sin compras obligatorias</span>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImg}
            alt="Comunidad Atomy"
            className="rounded-2xl shadow-2xl w-full object-cover max-h-[500px]"
          />
          <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg hidden md:block">
            <p className="text-primary-500 font-bold text-lg">96,000+</p>
            <p className="text-gray-500 text-sm">Miembros activos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
