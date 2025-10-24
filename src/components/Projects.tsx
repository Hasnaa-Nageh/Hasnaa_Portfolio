import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  gradient: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: "Doctor Appointment System",
      description:
        "A full-stack Doctor Appointment System built with React.js and Node.js, featuring secure authentication, role-based access, and a responsive UI for managing doctors and appointments.",
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "React.js"],
      github: "https://github.com/Hasnaa-Nageh/doctor-appointment",
      demo: "https://doctor-appointment-bshr-git-main-hasnaas-projects-4c94a544.vercel.app/",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "E-commerce Backend",
      description:
        "E-commerce platform managing users, products, categories, brands orders, carts, wishlists, reviews, and addresses. Includes role-based access control (user/admin), JWT authentication, admin dashboard APIs, file uploads (Multer), order & checkout , management, review & rating system, and comprehensive error handling.",
      technologies: ["Node.js", "Express.js", "MongoDB", "REST API"],
      github: "https://github.com/Hasnaa-Nageh/E-commerce-backend-node-js",
      demo: "https://e-commerce-backend-node-js-ten.vercel.app/",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      title: "Hospital Management System",
      description:
        "Backend API for hospital operations, covering patients, doctors, receptionists, and appointments. Features include profile management, appointment booking, doctor schedules, secure endpoints, JWT-based authentication, role-based access (admin/doctor/receptionist/patient), and validation.",
      github: "https://github.com/Hasnaa-Nageh/Hospital-System-backend",
      demo: "https://hospital-system-backend-three.vercel.app/",
      technologies: ["Node.js", "Express.js", "MongoDB", "REST API", "JWT"],
      gradient: "from-rose-500 to-pink-500",
    },
    {
      title: "Audio Library",
      description:
        "Backend for audio file management and user profiles, supporting authentication, profile image uploads, audio streaming, and secure access controls. Includes CRUD operations for media and user management, as well as robust error handling.",
      github: "https://github.com/Hasnaa-Nageh/auth-profile-api-nodejs",
      technologies: ["Node.js", "Express.js", "MongoDB", "JWT"],
      gradient: "from-violet-500 to-purple-500",
    },
    {
      title: "Amazon Clone",
      description:
        "Full-featured e-commerce website built with React.js, mimicking Amazon's user interface and functionality.",
      technologies: ["React.js", "JavaScript", "CSS"],
      demo: "https://amazon-clone-ruby-theta-14.vercel.app/",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      title: "Portfolio Website",
      description:
        "Responsive personal portfolio site showcasing projects and skills with modern design patterns.",
      technologies: ["React.js", "Tailwind CSS", "JavaScript"],
      demo: "https://amazon-clone-ruby-theta-14.vercel.app/",
      gradient: "from-sky-500 to-blue-500",
    },
    {
      title: "Travel Blog",
      description:
        "Travel blog website created using HTML, CSS, Bootstrap, jQuery, and JavaScript. Features include API integration for fetching travel data and responsive design.",
      technologies: ["HTML", "CSS", "Bootstrap", "jQuery", "JavaScript", "API"],
      github: "https://github.com/Hasnaa-Nageh/travel-blog",
      demo: "https://hasnaanageh321.github.io/Travel-Website/",
      gradient: "from-blue-500 to-sky-500",
    },
    {
      title: "Restaurant Website (Hagouga)",
      description:
        "A complete restaurant website built for a fictional brand called Hagouga. Includes a Home page introducing the restaurant, a Menu page showcasing dishes with images and prices, a Contact page with contact details, and an About page sharing the restaurant’s story. Developed with a focus on creativity and responsive design.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://lnkd.in/deEYACvE",
      demo: "https://lnkd.in/dKBCjSEg",
      gradient: "from-orange-500 to-red-500",
    },
    {
      title: "OneTech E-commerce Website",
      description:
        "A responsive e-commerce website featuring multiple pages such as Home, Super Deals, New Arrivals, Trends, Pages, and Contact. Built using modern web technologies to provide a smooth shopping experience with clean UI and interactive features.",
      technologies: ["HTML", "CSS", "jQuery", "JavaScript", "LocalStorage"],
      demo: "https://hasnaanageh321.github.io/on-Teach/",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Interior Design Landing Page",
      description:
        "A luxurious and modern landing page for an interior design brand, showcasing elegance, innovation, and high-end aesthetics. Designed with a focus on smooth user experience, balanced colors, refined typography, and premium visuals that reflect sophistication and creativity.",
      technologies: ["HTML", "CSS", "JavaScript"],
      demo: "https://hasnaanageh321.github.io/LandingPage2WebMaster/",
      gradient: "from-amber-500 to-yellow-500",
    },
    {
      title: "Full Stack To-Do List App",
      description:
        "A full-stack To-Do List application with user authentication and RESTful API integration. Users can create, update, and delete tasks with real-time synchronization between frontend and backend. Built for efficiency, clean UI, and seamless task management experience.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      demo: "https://to-do-list-frontend-git-main-hasnaas-projects-4c94a544.vercel.app/",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      title: "MediTime UI/UX Design",
      description:
        "An innovative UI/UX design for a medical reminder app helping patients and families manage medications and appointments easily. The design focuses on comfort, accessibility, and simplicity — especially for elderly users. Features include smart medication alerts, appointment tracking, an emergency mode, and a clean Material Design-inspired interface. Fully prototyped and interactive on Figma.",
      technologies: ["Figma", "UI/UX Design", "Prototyping", "Material Design"],
      demo: "https://www.figma.com/design/FWa30QE05Tf2880Rew9kpu/Untitled?node-id=1-103&t=3yjtPXcnly6YrTt2-1",
      gradient: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my skills in
            full-stack development
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                  )}
                  {!project.github && !project.demo && (
                    <span className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-500 rounded-lg text-sm font-medium">
                      <Github size={16} />
                      Private Repo
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
