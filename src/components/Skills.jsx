function Skills() {
  return (
    <section id="skills" className="px-8 py-20">
      <h2 className="text-3xl font-semibold mb-8">Skills</h2>

      <div className="flex flex-wrap gap-4">
        <span className="bg-zinc-900 px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          HTML
        </span>
        <span className="bg-zinc-900 px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          CSS
        </span>
        <span className="bg-zinc-900 px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          JavaScript
        </span>
        <span className="bg-zinc-900 px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          Tailwind CSS
        </span>
        <span className="bg-zinc-900 px-5 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          React
        </span>
      </div>
    </section>
  );
}

export default Skills;
