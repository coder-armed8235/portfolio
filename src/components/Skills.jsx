export default function Skills() {
  const skills = [
    {
      icon: "fa-brands fa-react",
      color: "text-cyan-400",
      title: "React",
      level: "Advanced",
      desc: "Portfolio • Hospital Appointment • Magic Match • Sound Pad"
    },
    {
      icon: "fa-brands fa-js",
      color: "text-yellow-400",
      title: "JavaScript",
      level: "Advanced",
      desc: "Study Planner • Leave Management • Sound Pad • Magic Match"
    },
    {
      icon: "⟨/⟩",
      color: "text-orange-400",
      title: "HTML + CSS",
      level: "Expert",
      desc: "Study Planner • Hospital App • Leave Management System"
    },
    {
      icon: "⚡",
      color: "text-green-400",
      title: "MERN Stack",
      level: "Intermediate",
      desc: "Hospital Appointment • Portfolio • E-commerce"
    },
    {
      icon: "fa-brands fa-github",
      color: "text-white",
      title: "Git + GitHub",
      level: "Daily",
      desc: "Version Control • Collaboration"
    },
    {
      icon: "fa-brands fa-figma",
      color: "text-pink-400",
      title: "Figma",
      level: "Proficient",
      desc: "Pet Website • Plants • E-commerce"
    }
  ];

  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <span className="px-4 py-1 bg-violet-500/10 text-violet-400 rounded-full text-sm font-medium">
          MY TOOLKIT
        </span>
        <h2 className="text-5xl font-semibold mt-4">Skills &amp; Technologies</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <div 
            key={index}
            className="bg-zinc-900 rounded-3xl p-8 hover:bg-zinc-800 group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`text-5xl ${skill.color} group-hover:rotate-12 transition-transform`}>
                {skill.icon === "⟨/⟩" || skill.icon === "⚡" ? (
                  <span className="font-bold">{skill.icon}</span>
                ) : (
                  <i className={skill.icon}></i>
                )}
              </div>
              <span className="text-xs font-mono bg-zinc-800 px-3 py-1 rounded-2xl text-zinc-300">
                {skill.level}
              </span>
            </div>
            <h3 className="text-2xl font-semibold mb-2">{skill.title}</h3>
            <p className="text-zinc-400 text-sm">{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}