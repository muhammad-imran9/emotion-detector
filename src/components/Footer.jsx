import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                EA
              </div>
              <span className="text-xl font-semibold">EmotionAI</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              A compassionate mental health analysis platform designed with care and understanding for your wellness journey.
            </p>
            <div className="flex space-x-4">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((platform, index) => (
                <button key={index} className="text-gray-400 hover:text-white transition">
                  {platform}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Assessment Tools</h3>
            <ul className="space-y-2">
              {['Facial Analysis', 'Voice Assessment', 'Personalized Insights', 'Progress Reports'].map((link, index) => (
                <li key={index}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-white transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support & Contact</h3>
            <ul className="space-y-2 text-gray-300">
              <li>TeamPucit@gmail.com</li>
              <li>24/7 Support Line</li>
              <li>Crisis Resources</li>
              <li>Emergency Contact</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© 2024 EmotionAI. Compassionate Mental Health Analysis.</p>
          <p className="mt-2 text-sm">
            For mental health emergencies, please contact your local emergency services immediately.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;