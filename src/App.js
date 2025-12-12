import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import AIDiagnosticReportPage from './pages/AIDiagnosticReportPage';
function App() {
  return (
    <div>
      <Routes>
        {/* Routes WITHOUT Header */}
        <Route path="/" element={
          <>
            <HomePage />
            <Footer />
          </>
        } />
        
        <Route path="/login" element={
          <>
            <LoginPage />
            <Footer />
          </>
        } />
        
        <Route path="/signup" element={
          <>
            <SignupPage />
            <Footer />
          </>
        } />
        
        {/* Route WITH Header (Dashboard only) */}
        <Route path="/dashboard" element={
          <>
            <Header />
            <Dashboard />
            <Footer />
          </>
        } />
       {/* AI Diagnostic Report */}
        <Route path="/ai-report" element={<><Header /><AIDiagnosticReportPage /><Footer /></>} />
      </Routes>
    </div>
  );
}

export default App;