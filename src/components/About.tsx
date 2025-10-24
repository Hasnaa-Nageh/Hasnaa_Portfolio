import { Code2, Palette, Server, Database } from "lucide-react";
import img1 from "./WhatsApp Image 2025-10-24 at 9.58.27 PM.jpeg";
const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Frontend Development",
      description:
        "Specialized in React.js with modern HTML, CSS, JavaScript, Bootstrap, and Tailwind CSS",
    },
    {
      icon: Server,
      title: "Backend Development",
      description:
        "Proficient in Node.js, Express.js, Mongoose, and building RESTful APIs",
    },
    {
      icon: Database,
      title: "Database Management",
      description:
        "Experienced with MongoDB and MySQL for robust data solutions",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Creating beautiful and intuitive user interfaces with Figma",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a passionate{" "}
              <span className="text-blue-600 font-semibold">
                MERN Stack Developer
              </span>{" "}
              based in Cairo, Egypt, specializing in building scalable and
              user-friendly web applications.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With expertise in{" "}
              <span className="font-semibold">
                React.js, Node.js, Express.js, and MongoDB
              </span>
              , I create full-stack solutions that deliver exceptional user
              experiences and robust backend systems.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a <span className="font-semibold">detail-oriented</span> and{" "}
              <span className="font-semibold">organized</span> developer who is
              always eager to learn new technologies and stay up-to-date with
              the latest industry trends. I believe in writing clean,
              maintainable code and following best practices.
            </p>
          </div>

          <div className="relative">
            <div className="w-full h-96 flex items-center justify-center overflow-hidden">
              <img
                src={img1}
                alt=""
                className="object-contain max-w-full max-h-full rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
