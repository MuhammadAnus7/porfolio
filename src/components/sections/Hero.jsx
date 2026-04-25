function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center">
        {/* "Available for work" badge */}
        <div className="inline-block mb-6">
          <span className="bg-green-100 text-green-800 text-sm font-semibold px-4 py-1 rounded-full">
            ✅ Available for work
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent mb-4">
          Muhammad Anus
        </h1>

        <div className="space-y-2 mb-6">
          <p className="text-2xl md:text-3xl text-gray-900 font-semibold">
            Full Stack Developer
          </p>
          <p className="text-xl text-gray-700">
            React • Node.js • AI Enthusiast
          </p>
        </div>

        <p className="text-lg text-gray-800 max-w-2xl mx-auto mb-8 leading-relaxed">
          I build modern web applications with focus on performance, scalability, and clean UI.
          Passionate about turning ideas into impactful digital experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:yourname@gmail.com"
            className="px-8 py-3 border-2 border-gray-300 text-gray-800 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;