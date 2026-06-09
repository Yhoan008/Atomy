import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";

const productos = [
  { nombre: "HemoHIM", desc: "Suplemento inmunológico estrella de Atomy", img: product1 },
  { nombre: "Absolute Cellactive Skincare", desc: "Set cosmético básico antienvejecimiento", img: product2 },
  { nombre: "The Fame Skincare", desc: "Línea premium de cuidado facial", img: product1 },
  { nombre: "Maquillaje Natural", desc: "Cosméticos con ingredientes naturales", img: product2 },
  { nombre: "Cuidado del Cabello y Cuerpo", desc: "Shampoos, jabones y cremas corporales", img: product1 },
  { nombre: "Productos para el Hogar", desc: "Limpieza ecológica y cuidado del hogar", img: product2 },
  { nombre: "Alimentos y Suplementos", desc: "Nutrición funcional para toda la familia", img: product1 },
];

export default function Productos() {
  return (
    <section id="productos" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Productos Destacados</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Calidad absoluta y precio absoluto — más de 568 productos naturales para tu bienestar.
          </p>
          <div className="w-20 h-1 bg-primary-500 mx-auto mt-3 rounded-full" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productos.map((p) => (
            <div
              key={p.nombre}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.nombre}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg">{p.nombre}</h3>
                <p className="text-gray-500 text-sm mt-1">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-block bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3.5 rounded-full transition shadow-lg"
          >
            Ver Catálogo Completo de 568 Productos
          </a>
        </div>
      </div>
    </section>
  );
}
