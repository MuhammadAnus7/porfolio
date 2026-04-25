function Skills() {
  const skillCategories = [
    {
      name: "Frontend",
      skills: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
    },
    {
      name: "Backend",
      skills: ["Node.js", "Express", "REST APIs", "MongoDB"],
    },
    {
      name: "Tools",
      skills: ["Git", "GitHub", "Vercel", "VS Code"],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12">
          Skills
        </h2>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {/* Category Title */}
              <h3 className="text-2xl font-semibold text-gray-800 mb-4 border-l-4 border-blue-500 pl-3">
                {category.name}
              </h3>

              {/* Skills Badges */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-full text-gray-700 font-medium text-sm shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;