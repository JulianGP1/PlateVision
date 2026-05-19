import CameraView from "./CameraView";

export default function Hero() {

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(16,185,129,0.12),transparent_40%)]" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 px-6 w-full relative z-10">

        <div className="flex flex-col justify-center">

          <p className="text-emerald-400 uppercase tracking-[0.4em] text-sm mb-5">
            Sistema Inteligente
          </p>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight">
            Reconocimiento
            <span className="text-emerald-400 block">
              Vehicular
            </span>
          </h1>

          <p className="mt-8 text-gray-400 text-lg max-w-xl">
            Plataforma avanzada de reconocimiento de placas
            vehiculares en tiempo real utilizando inteligencia
            artificial y visión computacional.
          </p>

          <div className="flex gap-4 mt-10">

            <button className="bg-emerald-400 text-black px-8 py-4 rounded-xl font-bold shadow-lg">
              Comenzar
            </button>

            <button className="glass px-8 py-4 rounded-xl border border-white/10">
              Ver Demo
            </button>

          </div>

        </div>

        <div className="flex items-center justify-center">
          <CameraView />
        </div>

      </div>

    </section>
  );
}