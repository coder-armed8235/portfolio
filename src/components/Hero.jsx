export default function Hero() {
  return (
    <section id="hero" className="hero-bg min-h-screen flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-zinc-900 rounded-3xl text-sm border border-zinc-700">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            OPEN TO WORK • Haryana, India
          </div>

          <h1 className="text-7xl md:text-8xl font-semibold tracking-tighter leading-none text-white">
            Frontend<br />Developer
          </h1>

          <h2 className="text-4xl md:text-5xl font-semibold text-violet-300">Amit Kumar</h2>

          <p className="max-w-md text-xl text-zinc-400 leading-relaxed">
            Frontend Developer and MCA student, focused on building clean, responsive, and user-friendly web interfaces.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="flex-1 md:flex-none px-8 py-5 bg-violet-500 hover:bg-violet-600 rounded-3xl font-semibold text-lg flex items-center justify-center gap-3">
              <i className="fa-solid fa-rocket"></i>
              View Projects
            </a>
            <a href="https://linkedin.com" target="_blank" className="flex-1 md:flex-none px-8 py-5 border border-zinc-700 hover:border-zinc-400 rounded-3xl font-semibold text-lg flex items-center justify-center gap-3">
              <i className="fa-brands fa-linkedin"></i> LinkedIn
            </a>
          </div>
        </div>

        {/* Visual Side */}
        <div className="hidden md:flex justify-center relative">
          <div className="w-96 h-96 bg-gradient-to-br from-violet-400 to-fuchsia-500 rounded-[4rem] rotate-12 shadow-2xl flex items-center justify-center">
            <div className="w-80 h-80 bg-zinc-950 rounded-3xl -rotate-12 flex items-center justify-center text-8xl">
              👩‍💻
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}