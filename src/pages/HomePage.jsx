import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 flex flex-col items-center justify-center p-4">
      {/* Main Logo/Title */}
      <div className="text-center mb-12">
        <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-6 shadow-lg">
          EA
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4">
          Emotion<span className="text-blue-500">AI</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
          Compassionate mental health support through advanced AI technology
        </p>
      </div>

      {/* Tagline */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <p className="text-lg text-gray-700 italic mb-6">
          "A gentle, understanding space for your mental wellness journey"
        </p>
        <div className="w-24 h-1 bg-blue-400 mx-auto rounded-full"></div>
      </div>

      {/* Entry Buttons */}
      <div className="flex flex-col sm:flex-row gap-6 mb-16">
        <Link to="/signup" className="w-full sm:w-auto">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-12 py-4 rounded-xl font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full">
            Begin Your Journey
          </button>
        </Link>
        
        <Link to="/login" className="w-full sm:w-auto">
          <button className="border-2 border-blue-500 text-blue-500 hover:bg-blue-50 px-12 py-4 rounded-xl font-semibold text-xl transition-all duration-300 transform hover:scale-105 w-full">
            Returning User
          </button>
        </Link>
      </div>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-blue-100 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-700 mb-2">Secure & Confidential</h3>
          <p className="text-gray-600 text-sm">Your privacy is our highest priority</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-blue-100 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-700 mb-2">AI-Powered Insights</h3>
          <p className="text-gray-600 text-sm">Gentle analysis for emotional understanding</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-blue-100 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-700 mb-2">Compassionate Support</h3>
          <p className="text-gray-600 text-sm">Always here with care and understanding</p>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center mt-8">
        <p className="text-gray-500 text-sm max-w-2xl mx-auto">
          EmotionAI provides supportive insights and is not a replacement for professional medical care. 
          If you're in crisis, please contact emergency services immediately.
        </p>
      </div>
    </div>
  );
};

export default HomePage;