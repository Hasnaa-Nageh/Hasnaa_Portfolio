import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hasnaanageh17@gmail.com',
      href: 'mailto:hasnaanageh17@gmail.com',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '(+20) 100 436 5044',
      href: 'tel:+201004365044',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Cairo, Egypt',
      color: 'from-rose-500 to-pink-500',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'hasnaa-nageh',
      href: 'https://www.linkedin.com/in/hasnaa-nageh/',
      color: 'from-sky-500 to-blue-500',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 h-full hover:shadow-lg transform hover:-translate-y-2 transition-all duration-300">
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>
                <p className="text-gray-500 text-sm mb-1">{item.label}</p>
                <p className="text-gray-900 font-medium break-words">{item.value}</p>
              </div>
            );

            return item.href ? (
              <a
                key={index}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block"
              >
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Let's Work Together
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you have a project in mind or just want to say hello, I'd love to hear from you.
            Let's create something amazing together!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hasnaanageh17@gmail.com"
              className="px-8 py-3 bg-white text-blue-600 rounded-full font-medium hover:bg-blue-50 transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
            >
              <Mail size={20} />
              Send Email
            </a>
            <a
              href="https://www.linkedin.com/in/hasnaa-nageh/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-blue-700 text-white rounded-full font-medium hover:bg-blue-800 transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
            >
              <Linkedin size={20} />
              Connect on LinkedIn
            </a>
            <a
              href="https://github.com/Hasnaa-Nageh"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
            >
              <Github size={20} />
              View GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
