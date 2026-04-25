function Footer() {
  return (
    <footer className="bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto text-center">
        {/* Name + Role */}
        <h3 className="text-lg font-semibold text-gray-800">Muhammad Anus</h3>
        <p className="text-gray-600 text-sm mt-1">Full Stack Developer</p>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-4">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-blue-600 transition-colors"
          >
            LinkedIn
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm mt-6">
          &copy; {new Date().getFullYear()} Muhammad Anus. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;