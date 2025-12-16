function Contact() {
  return (
    <section id="contact" className="text-center py-20 border-t border-gray-800">
      <h2 className="text-3xl font-semibold mb-4">Contact</h2>

      <p className="text-gray-400 mb-2">
        Email:{" "}
        <a href="mailto:mahammadthaiz678@gmail.com">
         mahammadthaiz678@gmail.com.com
        </a>
      </p>

      <p className="text-sm">
        GitHub:{" "}
        <a 
          href="https://github.com/thaiz765" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"
        
        >
        thaiz765
        </a>
      </p>

      <p className="text-sm">
        LinkedIn:{" "}
        <a 
          href="https://www.linkedin.com/in/mahammad-thaiz-7317a331b/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline"

        >
          Mahammad Thaiz
        </a>
      </p>
    </section>
  );
}

export default Contact;
