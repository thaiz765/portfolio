 function Projects() {
  return (
    <section id="projects" className="px-8 py-20">
      <h2 className="text-3xl font-semibold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-5 rounded-xl hover:scale-105 transition">
          <h3 className="font-semibold mb-2">Calculator</h3>
          <p className="text-gray-400 text-sm mb-4">
            Calculator built using HTML, CSS, and JavaScript.
          </p>
          <a
            href="https://github.com/thaiz765/calculator-.git"
            target="_blank"
            className="text-sm underline"
          >
            View on GitHub →
          </a>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl hover:scale-105 transition">
          <h3 className="font-semibold mb-2">Todo App</h3>
          <p className="text-gray-400 text-sm mb-4">
            Todo app built using React to manage daily tasks.
          </p>
          <a
            href="https://github.com/thaiz765/Todo-list.git"
            target="_blank"
            className="text-sm underline"
          >
            View on GitHub →
          </a>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl hover:scale-105 transition">
          <h3 className="font-semibold mb-2">Plentyx Blog</h3>
          <p className="text-gray-400 text-sm mb-4">
            Blog website built using HTML and TAILWINDCSS.
          </p>
          <a
            href="https://github.com/thaiz765/plantyx-blog.git"
            target="_blank"
            className="text-sm underline"
          >
            View on GitHub →
          </a>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl hover:scale-105 transition">
          <h3 className="font-semibold mb-2">Cheese Blog</h3>
          <p className="text-gray-400 text-sm mb-4">
            Cheese-themed blog website with clean UI built using HTML and TAILWINDCSS.
          </p>
          <a
            href="https://github.com/thaiz765/css-blog.git"
            target="_blank"
            className="text-sm underline"
          >
            View on GitHub →
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
