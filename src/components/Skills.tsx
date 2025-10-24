interface SkillCategory {
  category: string;
  skills: string[];
  color: string;
}

const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      category: 'Frontend',
      skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Tailwind CSS', 'React.js', 'TypeScript'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'RESTful APIs'],
      color: 'from-emerald-500 to-teal-500',
    },
    {
      category: 'Database',
      skills: ['MongoDB', 'Mongoose', 'MySQL'],
      color: 'from-rose-500 to-pink-500',
    },
    {
      category: 'UI/UX Design',
      skills: ['Figma'],
      color: 'from-violet-500 to-purple-500',
    },
    {
      category: 'Tools & Others',
      skills: ['Git', 'GitHub', 'VS Code', 'C++', 'Python', 'C#'],
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className={`w-1 h-8 bg-gradient-to-b ${category.color} rounded-full mr-3`}></div>
                <h3 className="text-xl font-bold text-gray-900">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-4 py-2 bg-white text-gray-700 rounded-lg text-sm font-medium shadow-sm hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-8">
            <p className="text-gray-700 text-lg font-medium mb-2">Always Learning</p>
            <p className="text-gray-600 max-w-xl">
              I'm constantly exploring new technologies and staying up-to-date with the latest trends in web development
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
