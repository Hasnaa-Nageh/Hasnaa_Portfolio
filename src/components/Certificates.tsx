import { Award } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  year: string;
  color: string;
}

const Certificates = () => {
  const certificates: Certificate[] = [
    {
      title: 'React.js',
      issuer: 'Creativa Ismailia',
      year: '2024',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Frontend Development',
      issuer: 'DEPI',
      year: '2024',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'HCIA–AI',
      issuer: 'Huawei',
      year: '2025',
      color: 'from-rose-500 to-pink-500',
    },
    {
      title: 'UI/UX Design',
      issuer: 'ITIDA',
      year: '2025',
      color: 'from-violet-500 to-purple-500',
    },
    {
      title: 'MERN Stack',
      issuer: 'NTI',
      year: '2025',
      color: 'from-amber-500 to-orange-500',
    },
  ];

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Certificates</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Professional certifications and achievements in web development
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`h-2 bg-gradient-to-r ${cert.color}`}></div>
              <div className="p-6">
                <div className={`w-14 h-14 bg-gradient-to-br ${cert.color} rounded-lg flex items-center justify-center mb-4`}>
                  <Award size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.title}</h3>
                <p className="text-gray-600 text-sm mb-1">{cert.issuer}</p>
                <p className="text-blue-600 text-sm font-semibold">{cert.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
