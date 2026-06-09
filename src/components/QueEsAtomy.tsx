import communityImg from "../assets/seminario.jpg";

export default function QueEsAtomy() {
  return (
    <section id="que-es-atomy" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">¿Qué es Atomy?</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <div>
              <h3 className="font-bold text-primary-600 text-lg">Origen y Trayectoria</h3>
              <p>
                Atomy es una empresa internacional especializada en productos de bienestar, nutrición,
                cuidado personal y hogar, fundada el 1 de junio de 2009 por el visionario empresario
                surcoreano <strong>Han-Gill Park</strong>, reconocido recientemente como el <strong>CEO más respetado de
                Corea del Sur</strong> por su liderazgo excepcional y integridad.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary-600 text-lg">Presencia Global</h3>
              <p>
                Operando en <strong>27 países</strong> de América, Asia y Europa, Atomy ha consolidado una comunidad
                de millones de miembros activos alrededor del mundo. Solo en <strong>Colombia</strong>, desde su
                llegada en 2020, la compañía cuenta con más de <strong>96,000 miembros activos</strong> que ya están
                transformando su consumo en ingresos reales.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary-600 text-lg">Filosofía Empresarial</h3>
              <p>
                La compañía se rige por el principio <strong>"Consumir, Amar y Compartir"</strong> y basa su
                existencia en el valor de que "las personas son lo más valioso". El bienestar de todos
                los seres humanos es la meta final de Atomy.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-primary-600 text-lg">Crecimiento y Reconocimiento</h3>
              <p>
                En 2025, Atomy Colombia celebra <strong>5 años de operación</strong> consolidándose como una de las
                compañías de mercadeo en red más destacadas del mercado, con crecimiento superior al
                80% y reconocimiento como "Best Place To Work" en Corea por 5 años consecutivos.
              </p>
            </div>
          </div>
          <div>
            <img
              src={communityImg}
              alt="Comunidad Atomy"
              className="rounded-2xl shadow-xl w-full object-cover max-h-[500px]"
            />
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                "Sin membresías pagas",
                "Sin inversiones iniciales",
                "Sin compras obligatorias",
                "Registro 100% gratuito",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 bg-primary-50 p-3 rounded-lg">
                  <span className="text-primary-500 font-bold">✓</span>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
