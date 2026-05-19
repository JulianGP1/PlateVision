export default function Navbar() {

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/40 backdrop-blur-2xl">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <h1 className="text-white text-3xl font-black tracking-tight">
          Plate
          <span className="text-emerald-400">
            Vision
          </span>
        </h1>

        <div className="hidden md:flex gap-10 text-sm text-gray-300 font-medium">

          <a href="#">
            Inicio
          </a>

          <a href="#">
            Tecnología
          </a>

          <a href="#">
            Dashboard
          </a>

          <a href="#">
            Contacto
          </a>

        </div>

      </div>

    </nav>
  );
}