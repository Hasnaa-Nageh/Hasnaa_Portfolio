import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="flex items-center justify-center gap-2 text-gray-300">
          Made with <Heart size={16} className="text-red-500 fill-red-500" /> by Hasnaa Nageh
        </p>
        <p className="text-gray-400 text-sm mt-2">
          {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
