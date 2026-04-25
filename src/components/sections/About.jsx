function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          About Me
        </h2>
        <div className="space-y-4 text-gray-700 text-lg">
          <p>
            I'm a <span className="font-semibold text-blue-600">Full Stack Developer</span> who loves solving complex problems with clean, scalable code.
            With expertise in <span className="font-medium">React, Node.js, and modern databases</span>, I turn ideas into high-performance web applications.
          </p>
          <p>
            My focus is on <span className="font-medium">user-centric design, performance optimization, and maintainable architecture</span>.
            I'm actively looking for opportunities where I can bring value and grow as an engineer.
          </p>
        </div>
        {/* Simple stats or decorative line */}
        <div className="mt-8 flex justify-center gap-8 text-sm text-gray-500">
          <span>⚡ 3+ years experience</span>
          <span>🚀 15+ projects shipped</span>
          <span>🌍 Remote / On-site</span>
        </div>
      </div>
    </section>
  );
}

export default About;