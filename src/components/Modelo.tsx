const pasos = [
  { num: "1", title: "REGÍSTRATE GRATIS", desc: "Sin costo alguno, accede inmediatamente al programa" },
  { num: "2", title: "COMPRA PRODUCTOS QUE YA USAS", desc: "Skin care, suplementos, cuidado del hogar — productos de calidad a precios accesibles" },
  { num: "3", title: "GANA PUNTOS PV", desc: "Las compras de tu red generan puntos. Tú y tus afiliados acumulan puntos con cada compra" },
  { num: "4", title: "AFILIA A NUEVAS PERSONAS", desc: "Construye tu red: cada nuevo miembro suma PV a tu línea" },
  { num: "5", title: "RECIBE COMISIONES", desc: "Los PV se convierten en comisiones pagadas semanalmente" },
];

export default function Modelo() {
  return (
    <section id="modelo" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Cómo Funciona: Tu Consumo se Convierte en Dinero Real
          </h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid md:grid-cols-5 gap-4 mb-12">
          {pasos.map((paso, i) => (
            <div key={i} className="relative">
              <div className="bg-primary-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                {paso.num}
              </div>
              <h3 className="font-bold text-gray-900 text-sm text-center mb-2">{paso.title}</h3>
              <p className="text-gray-500 text-xs text-center leading-relaxed">{paso.desc}</p>
              {i < pasos.length - 1 && (
                <div className="hidden md:block absolute top-5 -right-2 text-primary-300 text-2xl">→</div>
              )}
            </div>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center bg-primary-50 rounded-2xl p-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Diagrama del Modelo</h3>
            <p className="text-gray-600 leading-relaxed">
              Cada persona que afilias forma parte de tu red. Todos acumulan PV (Puntos de Valor)
              con sus compras, y esos puntos fluyen hacia arriba generando comisiones para ti.
              <br /><br />
              <strong>Promotor → Afiliados 1er nivel → Afiliados 2do nivel</strong>
              <br /><br />
              <span className="text-primary-500 font-semibold">⚡ PV fluyendo hacia arriba</span>
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="bg-primary-500 text-white px-6 py-3 rounded-lg font-bold text-center">
                TÚ
              </div>
              <div className="flex gap-4 mt-4 justify-center">
<div className="bg-primary-400 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Afiliado 1
                </div>
                <div className="bg-primary-400 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Afiliado 2
                </div>
                <div className="bg-primary-400 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                Afiliado 3
                </div>
              </div>
              <div className="flex gap-4 mt-4 justify-center">
                <div className="bg-primary-200 text-primary-800 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  A1.1
                </div>
                <div className="bg-primary-200 text-primary-800 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  A2.1
                </div>
                <div className="bg-primary-200 text-primary-800 px-3 py-1.5 rounded-lg text-xs font-semibold">
                  A3.1
                </div>
              </div>
              <p className="text-center text-primary-500 text-sm font-semibold mt-4">⬆ PV fluyendo hacia arriba</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
