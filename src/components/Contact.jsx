export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Message sent successfully! (Demo - In real app this would connect to backend)");
    e.target.reset();
  };

  return (
    <section id="contact" className="bg-zinc-950 py-24 border-t border-zinc-800">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-5xl font-semibold mb-6">Let's build something great together</h2>
        <p className="text-xl text-zinc-400 max-w-md mx-auto">
          I'm open to full-time roles, internships, and collaborative projects. 
          Feel free to reach out!
        </p>

        <form onSubmit={handleSubmit} className="mt-12 max-w-xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" 
              placeholder="Your name" 
              required
              className="bg-zinc-900 border border-zinc-700 focus:border-violet-400 rounded-3xl px-8 py-6 outline-none text-white placeholder-zinc-500"
            />
            <input 
              type="email" 
              placeholder="your@email.com" 
              required
              className="bg-zinc-900 border border-zinc-700 focus:border-violet-400 rounded-3xl px-8 py-6 outline-none text-white placeholder-zinc-500"
            />
          </div>
          
          <textarea 
            placeholder="Tell me about your project or opportunity..." 
            rows="6"
            required
            className="bg-zinc-900 border border-zinc-700 focus:border-violet-400 rounded-3xl px-8 py-6 outline-none w-full text-white placeholder-zinc-500 resize-y"
          ></textarea>

          <button 
            type="submit"
            className="w-full py-7 bg-white hover:bg-violet-400 hover:text-white text-zinc-950 rounded-3xl font-semibold text-xl flex items-center justify-center gap-4 transition-all active:scale-95"
          >
            SEND MESSAGE
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>

        <div className="mt-16 flex justify-center gap-10 text-4xl text-zinc-400">
          <a href="#" className="hover:text-violet-400"><i className="fa-brands fa-linkedin"></i></a>
          <a href="#" className="hover:text-violet-400"><i className="fa-brands fa-github"></i></a>
          <a href="#" className="hover:text-violet-400"><i className="fa-brands fa-twitter"></i></a>
        </div>
      </div>
    </section>
  );
}