import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-violet-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl">F</div>
          <span className="text-2xl font-semibold tracking-tighter">frontend</span>
        </div>

        <div className="hidden md:block text-lg font-medium">Amit Kumar</div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Home', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => { e.preventDefault(); scrollTo(item.toLowerCase()); }}
              className="nav-link text-zinc-400 hover:text-white relative"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-zinc-400"
        >
          <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>

        <a
          href="#contact"
          onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
          className="hidden md:flex items-center gap-2 px-6 py-3 bg-white text-zinc-950 rounded-3xl font-semibold hover:bg-violet-400 hover:text-white"
        >
          <i className="fa-solid fa-paper-plane"></i>
          LET'S TALK
        </a>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800 px-6 py-8">
          <div className="flex flex-col gap-6 text-lg">
            {['Home', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => { e.preventDefault(); scrollTo(item.toLowerCase()); }}
                className="text-zinc-400 hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
              className="mt-4 py-4 bg-white text-zinc-950 rounded-3xl font-semibold text-center"
            >
              LET'S TALK
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}