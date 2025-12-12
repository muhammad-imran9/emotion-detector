import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-blue-50">
      {/* FEATURES SECTION - Fixed the opening tag */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-700 mb-4">Our Approach</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Gentle, multi-modal analysis designed with your comfort and wellbeing in mind
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Facial Analysis Card */}
            <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 hover:border-blue-300 transition-all">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-blue-500 mb-6 mx-auto border border-blue-200">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4 text-center">Facial Expression Understanding</h3>
              <p className="text-gray-600 text-center mb-6">
                Gentle analysis of facial expressions to help understand emotional patterns with care and respect
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <h4 className="font-semibold text-gray-700 mb-2 text-center">Emotional Insights</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  <span>• Calmness</span>
                  <span>• Happiness</span>
                  <span>• Concern</span>
                  <span>• Peacefulness</span>
                </div>
              </div>
            </div>

            {/* Voice Analysis Card */}
            <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 hover:border-blue-300 transition-all">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-blue-500 mb-6 mx-auto border border-blue-200">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4 text-center">Voice Pattern Insights</h3>
              <p className="text-gray-600 text-center mb-6">
                Compassionate analysis of speech patterns to understand emotional wellbeing and provide supportive feedback
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <h4 className="font-semibold text-gray-700 mb-2 text-center">Voice Insights</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                  <span>• Calm Patterns</span>
                  <span>• Stress Indicators</span>
                  <span>• Emotional Tone</span>
                  <span>• Speaking Rhythm</span>
                </div>
              </div>
            </div>

            {/* Personalized Insights Card */}
            <div className="bg-blue-50 p-8 rounded-xl border border-blue-100 hover:border-blue-300 transition-all">
              <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center text-blue-500 mb-6 mx-auto border border-blue-200">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4 text-center">Personalized Insights</h3>
              <p className="text-gray-600 text-center mb-6">
                AI-powered analysis that provides gentle, personalized insights and supportive recommendations for your wellbeing
              </p>
              <div className="bg-white rounded-lg p-4 border border-blue-100">
                <h4 className="font-semibold text-gray-700 mb-2 text-center">Your Benefits</h4>
                <div className="grid grid-cols-1 gap-2 text-sm text-gray-600">
                  <span>• Tailored recommendations</span>
                  <span>• Gentle progress tracking</span>
                  <span>• Compassionate insights</span>
                  <span>• Supportive guidance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ASSESSMENT INTRODUCTION SECTION */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-700 mb-4">Begin When You're Ready</h2>
          <p className="text-xl text-gray-600 mb-8">
            Our gentle assessment is available whenever you feel comfortable to start
          </p>
          
          <div className="bg-white rounded-xl shadow-sm p-8 border border-blue-200 max-w-2xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Assessment Info */}
              <div className="text-left">
                <h3 className="text-2xl font-bold text-gray-700 mb-4">Gentle Assessment</h3>
                <p className="text-gray-600 mb-4">
                  Our compassionate questionnaire helps understand your emotional patterns in a safe, supportive way.
                </p>
                <ul className="space-y-2 text-gray-600 mb-6">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                    Completely confidential
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                    No pressure - go at your pace
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                    Supportive insights only
                  </li>
                </ul>
              </div>
              
              {/* Start Assessment */}
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-700 mb-4">Ready to Begin?</h4>
                <p className="text-gray-600 mb-6">
                  Start when you feel comfortable. You can pause anytime.
                </p>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-medium transition w-full">
                  Start Gentle Assessment
                </button>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-blue-200">
              <p className="text-sm text-gray-500">
                Remember: This is a supportive tool, not a replacement for professional medical care. 
                If you're in crisis, please contact emergency services immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

     
      {/* RESOURCES SECTION */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-700 mb-4">Mental Health Resources</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Supportive information for your wellness journey</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Resource 1 */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 hover:border-blue-300 transition">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-blue-500 mb-4 border border-blue-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-3">Understanding Emotions</h3>
              <p className="text-gray-600 mb-4">Gentle guide to recognizing and understanding emotional patterns in daily life.</p>
              <button className="text-blue-500 font-medium hover:text-blue-600 transition">
                Read Guide
              </button>
            </div>

            {/* Resource 2 */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 hover:border-blue-300 transition">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-blue-500 mb-4 border border-blue-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-3">Daily Wellness Practices</h3>
              <p className="text-gray-600 mb-4">Simple, gentle practices to support mental wellbeing throughout your day.</p>
              <button className="text-blue-500 font-medium hover:text-blue-600 transition">
                Read Guide
              </button>
            </div>

            {/* Resource 3 */}
            <div className="bg-white rounded-xl p-6 border border-blue-100 hover:border-blue-300 transition">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-blue-500 mb-4 border border-blue-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-700 mb-3">Support Resources</h3>
              <p className="text-gray-600 mb-4">Compassionate information about when and how to seek additional support.</p>
              <button className="text-blue-500 font-medium hover:text-blue-600 transition">
                Read Guide
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;