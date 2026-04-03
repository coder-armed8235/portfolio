export default function Footer() {
  return (
    <footer className="bg-black py-10 text-center text-xs text-zinc-500 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>© 2026 Amit Kumar • Built with ❤️ and Tailwind CSS</div>
        
        <div className="flex gap-8">
          <a href="#" className="hover:text-zinc-300">Privacy</a>
          <a href="#" className="hover:text-zinc-300">Sitemap</a>
        </div>
        
        <div className="text-violet-300">
          Inspired by your request • Built as React + Tailwind
        </div>
      </div>
    </footer>
  );
}