import { useState } from 'react';
import { projects } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  const filters = [
    { label: 'All', value: 'all' },
    { label: 'React', value: 'react' },
    { label: 'JavaScript', value: 'javascript' },
    { label: 'MERN', value: 'mern' },
    { label: 'Full Stack', value: 'fullstack' },
  ];

  return (
    <section id="projects" className="bg-zinc-900 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="px-4 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm font-medium">FEATURED WORK</span>
            <h2 className="text-5xl font-semibold mt-4">Projects</h2>
          </div>

          <div className="flex flex-wrap gap-3 mt-6 md:mt-0">
            {filters.map(filter => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-6 py-3 rounded-3xl text-sm font-semibold transition-all ${
                  activeFilter === filter.value 
                    ? 'bg-white text-zinc-950' 
                    : 'border border-zinc-700 hover:border-white'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card bg-zinc-800 rounded-3xl overflow-hidden group">
              <div className="h-60 bg-zinc-700 flex items-center justify-center text-8xl border-b border-zinc-700">
                {project.emoji}
              </div>
              <div className="p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, i) => (
                    <span key={i} className="text-xs font-mono bg-zinc-700 px-3 py-1 rounded-2xl">{t}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                <p className="text-zinc-400 text-sm line-clamp-3">{project.desc}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-violet-400 hover:gap-3 text-sm font-medium">
                  View Project <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}