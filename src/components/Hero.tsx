import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fade-in">
          <p className="text-blue-600 font-medium text-lg mb-4">Hello, I'm</p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
            Hasnaa Nageh
          </h1>
          <p className="text-2xl sm:text-3xl text-gray-700 mb-8">
            MERN Stack Developer & Full Stack Developer
          </p>
          <p className="text-xl text-gray-600 mb-4 max-w-2xl mx-auto leading-relaxed">
            A passionate MERN Stack Developer who builds scalable and user-friendly web applications.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={scrollToContact}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200"
            >
              Get In Touch
            </button>
            <a
              href="https://github.com/Hasnaa-Nageh"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-medium hover:border-blue-600 hover:text-blue-600 transform hover:-translate-y-1 transition-all duration-200"
            >
              View GitHub
            </a>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/Hasnaa-Nageh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/hasnaa-nageh/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:hasnaanageh17@gmail.com"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Mail size={28} />
            </a>
          </div>
        </div>

        <div className="mt-16 animate-bounce">
          <ArrowDown className="mx-auto text-gray-400" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
