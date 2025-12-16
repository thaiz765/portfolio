function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-5 border-b border-gray-800 fixed w-full bg-black z-50">
      <h1 className="text-lg font-semibold">Mahammad Thaiz</h1>

      <div className="flex gap-6 text-sm text-gray-400">
        <a href="#home" className="hover:text-white">Home</a>
        <a href="#about" className="hover:text-white">About</a>
        <a href="#skills" className="hover:text-white">Skills</a>
        <a href="#projects" className="hover:text-white">Projects</a>
        <a href="#contact" className="hover:text-white">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
