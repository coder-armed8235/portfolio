export default function Education() {
  return (
    <section id="education" className="max-w-7xl mx-auto px-6 py-24 bg-zinc-950">
      <div className="text-center mb-12">
        <span className="px-4 py-1 bg-amber-500/10 text-amber-400 rounded-full text-sm font-medium">
          JOURNEY SO FAR
        </span>
        <h2 className="text-5xl font-semibold mt-4">Education &amp; Qualifications</h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-12">
        {/* Academic Background */}
        <div>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <i className="fa-solid fa-graduation-cap text-2xl"></i>
            Academic Background
          </h3>
          <div className="space-y-10">
            <div className="flex gap-8">
              <div className="w-32 text-right text-sm text-zinc-400 pt-1">2025 — Present</div>
              <div className="flex-1">
                <div className="font-semibold text-lg">Master of Computer Applications (MCA)</div>
                <div className="text-violet-300">Lovely Professional University</div>
                <div className="text-zinc-400 text-sm mt-1">Specialization in Web Development</div>
              </div>
            </div>

            <div className="flex gap-8">
              <div className="w-32 text-right text-sm text-zinc-400 pt-1">2022 — 2025</div>
              <div className="flex-1">
                <div className="font-semibold text-lg">Bachelor of Computer Applications (BCA)</div>
                <div className="text-violet-300">Lovely Professional University • Grade: 8.67</div>
              </div>
            </div>

            <div className="flex gap-8">
              <div className="w-32 text-right text-sm text-zinc-400 pt-1">2020 — 2021</div>
              <div className="flex-1">
                <div className="font-semibold text-lg">Intermediate (Non-Medical)</div>
                <div className="text-zinc-400">Government Senior Secondary School • 96%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-3">
            <i className="fa-solid fa-certificate text-2xl"></i>
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Back End Development and APIs V8 - freeCodeCamp",
              "Frontend Development Libraries - freeCodeCamp",
              "Responsive Web Design - freeCodeCamp",
              "Git - Simplilearn"
            ].map((cert, i) => (
              <div key={i} className="bg-zinc-900 p-6 rounded-3xl hover:bg-zinc-800">
                <div className="font-medium">{cert}</div>
                <div className="text-sm text-zinc-400 mt-2">Dec 2025</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}