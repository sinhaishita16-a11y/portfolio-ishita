/*
Ishita's Interactive Copywriting Portfolio (single-file React + Tailwind component)

How to preview:
1. Create a new Vite React app (recommended):
   npm create vite@latest ishita-portfolio -- --template react
   cd ishita-portfolio
2. Install dependencies:
   npm install
3. Set up Tailwind (official quick setup):
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   // tailwind.config.cjs: set content to ["./index.html","./src/**/*.{js,jsx,ts,tsx}"]
   // src/index.css: add @tailwind base; @tailwind components; @tailwind utilities;
4. Replace src/App.jsx with this file's content, and import './index.css' in src/main.jsx
5. Run: npm run dev

This single-file component is production-ready for quick preview. It uses Tailwind utility classes and standard React.
*/

import React, { useState } from 'react';

const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const projects = [
  {
    title: 'Club Mahindra — Comic Emailers (Internal Communication)',
    subtitle: 'Make employees actually read the Code of Conduct',
    blurb:
      'Turned policy into punchlines — comic-style storytelling to simplify serious rules and increase employee engagement.',
    tags: ['Internal Comm', 'Concept', 'Email'],
  },
  {
    title: 'Duville Estates — Brand Feel',
    subtitle: 'Make people feel the brand before they buy into it',
    blurb: 'Social-first content, OOH ideas and calendar planning to give the brand a lived-in personality.',
    tags: ['Real Estate', 'OOH', 'Social'],
  },
  {
    title: 'Rejuran — Skincare Performance Ads',
    subtitle: '$1,200 in revenue with a 3x ROI',
    blurb: 'Performance-first ad copy and UGC concepts for a skincare brand.',
    tags: ['Performance', 'UGC', 'Ads'],
  },
  {
    title: 'Spec Ads & Scripts',
    subtitle: 'From weird to effective',
    blurb: 'Spec ads and short scripts that twist expectations — like the Hindware script assignment that leans into brand eccentricity.',
    tags: ['Scripts', 'Spec Ads'],
  },
];

export default function App() {
  const [active, setActive] = useState('work');
  const [openProject, setOpenProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-rose-500 to-indigo-500 flex items-center justify-center text-white font-bold">IS</div>
            <div>
              <h1 className="font-semibold">Ishita Sinha</h1>
              <p className="text-xs text-gray-600">Copywriter • Storyteller • Strategy-leaning Creative</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((n) => (
              <button
                key={n.id}
                onClick={() => setActive(n.id)}
                className={`text-sm font-medium ${active === n.id ? 'text-rose-600' : 'text-gray-700 hover:text-gray-900'}`}
              >
                {n.label}
              </button>
            ))}
            <a href="#contact" className="inline-block ml-2 px-4 py-2 text-sm bg-rose-600 text-white rounded-lg shadow">Hire / Collaborate</a>
          </nav>

          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="menu" className="p-2 rounded-md border">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-6 py-4 flex flex-col space-y-3">
              {navItems.map((n) => (
                <button key={n.id} onClick={() => { setActive(n.id); setMenuOpen(false); }} className="text-left">
                  {n.label}
                </button>
              ))}
              <a href="#contact" onClick={() => setMenuOpen(false)} className="inline-block px-4 py-2 bg-rose-600 text-white rounded-lg">Hire / Collaborate</a>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Words with intent. Ideas with teeth.</h2>
            <p className="mt-4 text-gray-700">I craft copy that moves people — from internal comic emailers that actually get read to performance ads that convert. Browse the work, peek the process, and let's make something sharp.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" onClick={() => setActive('work')} className="px-4 py-2 bg-rose-600 text-white rounded-lg">View Work</a>
              <a href="#contact" onClick={() => setActive('contact')} className="px-4 py-2 border rounded-lg">Get in touch</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="p-3 bg-white border rounded">Experience — Agency + Brand</div>
              <div className="p-3 bg-white border rounded">Specialties — Copy, Scripts, Concept</div>
              <div className="p-3 bg-white border rounded">Formats — Email, OOH, Social, Ads</div>
              <div className="p-3 bg-white border rounded">Results — ROI-driven work</div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-tr from-indigo-100 to-rose-50 border p-6 flex flex-col justify-between">
              <div>
                <h3 className="font-semibold">Selected slides</h3>
                <p className="mt-2 text-sm text-gray-600">A quick visual glance into the visual language and chosen campaigns.</p>
              </div>
              <div className="flex items-center gap-3">
                <img alt="slide thumb" src="https://images.unsplash.com/photo-1520975918767-2d2f8a30d4a0?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" className="w-20 h-20 rounded-md object-cover border" />
                <div>
                  <p className="text-sm font-medium">Club Mahindra — Comic Emailer</p>
                  <p className="text-xs text-gray-500">Internal communication that lands.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Work / Projects */}
        <section id="work" className="mt-12">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">Selected Work</h3>
            <div className="text-sm text-gray-500">{projects.length} projects • Updated recently</div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {projects.map((p, idx) => (
              <article key={idx} className="bg-white rounded-xl p-6 border hover:shadow-lg transition" onClick={() => setOpenProject(p)}>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold">{p.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{p.subtitle}</p>
                  </div>
                  <div className="text-xs text-gray-400">Case study</div>
                </div>

                <p className="mt-4 text-gray-700">{p.blurb}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded">{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About / USP */}
        <section id="about" className="mt-12 bg-gradient-to-r from-white via-rose-50 to-white p-8 rounded-xl border">
          <h3 className="text-2xl font-semibold">About — The idea behind the work</h3>
          <p className="mt-3 text-gray-700">I read somewhere a copywriter's job is to bring out the weirdness of a brand. I use storytelling, strategic hooks and clear RTBs to make copy that’s memorable and defensible.</p>

          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white border rounded">
              <h4 className="font-semibold">Strategic Thinking</h4>
              <p className="text-sm text-gray-600 mt-1">Copy with a plan — commercial outcomes in mind.</p>
            </div>
            <div className="p-4 bg-white border rounded">
              <h4 className="font-semibold">Versatile Formats</h4>
              <p className="text-sm text-gray-600 mt-1">Email, OOH, social, scripts — you name it.</p>
            </div>
            <div className="p-4 bg-white border rounded">
              <h4 className="font-semibold">Results Focused</h4>
              <p className="text-sm text-gray-600 mt-1">Performance copy backed by ROI metrics.</p>
            </div>
          </div>
        </section>

        {/* Contact / Footer CTA */}
        <section id="contact" className="mt-12">
          <div className="bg-white p-8 rounded-xl border flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Let's make something sharp</h3>
              <p className="text-gray-600 mt-2">Available for freelance and collaborations. Based in Bangalore — open to remote or hybrid roles.</p>
            </div>

            <div className="mt-6 md:mt-0">
              <a href="mailto:sinhaishita16@gmail.com" className="px-5 py-3 bg-rose-600 text-white rounded-lg">Email Ishita</a>
            </div>
          </div>

          <footer className="mt-6 text-sm text-gray-500">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>© {new Date().getFullYear()} Ishita Sinha — Copywriter</div>
              <div className="flex items-center space-x-4 mt-3 md:mt-0">
                <a href="https://www.linkedin.com/in/ishita-sinha-1325181b4" className="underline text-gray-600">LinkedIn</a>
                <a href="mailto:sinhaishita16@gmail.com" className="underline text-gray-600">sinhaishita16@gmail.com</a>
              </div>
            </div>
          </footer>
        </section>
      </main>

      {/* Project modal */}
      {openProject && (
        <div className="fixed inset-0 z-40 flex items-end md:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpenProject(null)} />
          <div className="relative bg-white rounded-xl max-w-3xl w-full p-6 border shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-lg">{openProject.title}</h4>
                <p className="text-sm text-gray-600">{openProject.subtitle}</p>
              </div>
              <button onClick={() => setOpenProject(null)} className="p-2 rounded">Close</button>
            </div>

            <p className="mt-4 text-gray-700">{openProject.blurb}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {openProject.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-1 bg-gray-100 rounded">{t}</span>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <a href="mailto:sinhaishita16@gmail.com" className="px-4 py-2 bg-rose-600 text-white rounded">Discuss this project</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
