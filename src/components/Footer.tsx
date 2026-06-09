export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <img src="/src/assets/logo.png" alt="Atomy" className="h-8 brightness-0 invert mb-4" />
            <p className="text-sm text-gray-400 leading-relaxed">
              Transformando consumo en ingresos reales desde 2009.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Recursos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition">Plan de Compensación</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Catálogo de Productos</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Términos y Condiciones</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Política de Privacidad</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition">WhatsApp</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Email</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Teléfono</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Redes Sociales</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition">Instagram</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">Facebook</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-500">
          © 2026 Atomy Colombia SAS — Distribuidor Independiente: [Tu Nombre]
        </div>
      </div>
    </footer>
  );
}
