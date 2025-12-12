import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Link to Home */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              EA
            </div>
            <span className="text-xl font-semibold text-gray-700">EmotionAI</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            {/* Home Dropdown */}
            <div className="relative group">
              <Link
                to="/"
                className="text-gray-600 hover:text-blue-500 font-medium transition py-2 block"
              >
                Home
              </Link>
              <div className="absolute left-0 mt-1 w-48 bg-white shadow-lg rounded-lg border border-blue-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <a href="#overview" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Overview</a>
                <a href="#dashboard" className="block px-4 py-3 hover:bg-blue-50 text-gray-600">Dashboard</a>
              </div>
            </div>

            {/* Features Dropdown */}
            <div className="relative group">
              <button className="text-gray-600 hover:text-blue-500 font-medium transition py-2">
                Features
              </button>
              <div className="absolute left-0 mt-1 w-56 bg-white shadow-lg rounded-lg border border-blue-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <a href="#facial-analysis" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Facial Expression Analysis</a>
                <a href="#voice-analysis" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Voice Pattern Analysis</a>
                <a href="#personalized-insights" className="block px-4 py-3 hover:bg-blue-50 text-gray-600">Personalized Insights</a>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-gray-600 hover:text-blue-500 font-medium transition py-2">
                Services
              </button>
              <div className="absolute left-0 mt-1 w-52 bg-white shadow-lg rounded-lg border border-blue-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/ai-report" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">AI Diagnostic Report</Link>
                <a href="#therapy" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Virtual Therapy Sessions</a>
                <a href="#progress" className="block px-4 py-3 hover:bg-blue-50 text-gray-600">Progress Monitoring</a>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="text-gray-600 hover:text-blue-500 font-medium transition py-2">
                Resources
              </button>
              <div className="absolute left-0 mt-1 w-48 bg-white shadow-lg rounded-lg border border-blue-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <a href="#research" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Research Papers</a>
                <a href="#guides" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Mental Health Guides</a>
                <a href="#crisis" className="block px-4 py-3 hover:bg-blue-50 text-gray-600">Crisis Support</a>
              </div>
            </div>

            {/* About Dropdown */}
            <div className="relative group">
              <button className="text-gray-600 hover:text-blue-500 font-medium transition py-2">
                About
              </button>
              <div className="absolute left-0 mt-1 w-44 bg-white shadow-lg rounded-lg border border-blue-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <a href="#mission" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Our Mission</a>
                <a href="#team" className="block px-4 py-3 hover:bg-blue-50 text-gray-600 border-b border-blue-100">Our Team</a>
                <a href="#contact" className="block px-4 py-3 hover:bg-blue-50 text-gray-600">Contact</a>
              </div>
            </div>
          </div>

          {/* Profile Menu */}
          <div className="relative group">
            <button className="flex items-center space-x-3 focus:outline-none">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg z-50 border border-blue-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              <div className="px-4 py-3 border-b border-blue-100">
                <p className="text-sm font-medium text-gray-700">John Doe</p>
                <p className="text-xs text-gray-500">john.doe@example.com</p>
              </div>
              <Link to="/dashboard" className="block px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition">Dashboard</Link>
              <Link to="/profile" className="block px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition">My Profile</Link>
              <Link to="/settings" className="block px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition">Settings</Link>
              <Link to="/help" className="block px-4 py-3 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition">Help & Support</Link>
              <div className="border-t border-blue-100">
                <button className="w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 hover:text-red-600 transition">Logout</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
