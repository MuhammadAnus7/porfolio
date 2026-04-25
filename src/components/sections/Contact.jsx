function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          Contact Me
        </h2>

        {/* Short professional line */}
        <p className="text-center text-gray-600 text-lg mb-12">
          Have a project or opportunity? Let’s connect.
        </p>

        {/* Two-column layout on desktop: left (contact info) + right (form) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left side: Email + Social Links */}
          <div className="space-y-8">
            {/* Email Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Email Me</h3>
              <a
                href="mailto:yourname@gmail.com"
                className="text-blue-600 hover:text-blue-800 text-lg break-all"
              >
                yourname@gmail.com
              </a>
            </div>

            {/* Social Links Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Find Me Online</h3>
              <div className="flex justify-center gap-6">
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://twitter.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Twitter/X
                </a>
              </div>
            </div>
          </div>

          {/* Right side: Contact Form UI (no backend) */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Send a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Form submitted (demo) – no backend connected.");
              }}
              className="space-y-4"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
                  placeholder="Hi, I'd love to discuss a project with you..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 shadow-sm"
              >
                Send Message
              </button>
            </form>
            <p className="text-xs text-gray-500 text-center mt-4">
              This is a demo form – no data is stored or sent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;