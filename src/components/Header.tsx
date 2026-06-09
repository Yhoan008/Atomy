export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src="/src/assets/logo.png" alt="Atomy" className="h-10" />
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <a href="#inicio" className="hover:text-primary-500 transition">Inicio</a>
          <a href="#que-es-atomy" className="hover:text-primary-500 transition">¿Qué es Atomy?</a>
          <a href="#beneficios" className="hover:text-primary-500 transition">Beneficios</a>
          <a href="#productos" className="hover:text-primary-500 transition">Productos</a>
          <a href="#modelo" className="hover:text-primary-500 transition">Modelo</a>
        </nav>
        <a
          href="#"
          className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition"
        >
          Únete Gratis
        </a>
      </div>
    </header>
  );
}
