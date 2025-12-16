function Hero() {
  return (
    <section id="home" className="h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-5xl font-bold mb-4">
        Hi, I'm <span className="text-gray-300">Mahammad</span>
      </h1>

      <p className="text-gray-400 max-w-xl mb-6">
        Frontend developer building clean and minimal web interfaces using React
        and Tailwind CSS.
      </p>
      
      <a href="#projects">
      <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition">
        View Projects
      </button>
      </a>
    </section>
  );
}

export default Hero;