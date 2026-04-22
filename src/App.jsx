import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Templates from './pages/Templates';
import ATSChecker from './pages/ATSChecker';
import Portfolio from './pages/Portfolio';
import { ResumeProvider } from './context/ResumeContext';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Pricing from './pages/Pricing';

// Placeholder Pages for the remaining sections
const Analyzer = () => <div className="p-10"><h1>Job Description Analyzer</h1><p>Compare resume with job description...</p></div>;
const Feedback = () => <div className="p-10"><h1>Resume Score & Feedback</h1><p>AI feedback per section...</p></div>;
const CoverLetter = () => <div className="p-10"><h1>Cover Letter Builder</h1><p>Auto-generate letters...</p></div>;
const LinkedIn = () => <div className="p-10"><h1>LinkedIn Optimizer</h1><p>Optimize your profile...</p></div>;
const InterviewPrep = () => <div className="p-10"><h1>Interview Prep</h1><p>Common questions and tips...</p></div>;
const Dashboard = () => <div className="p-10 text-center py-20">
    <h1 className="text-4xl font-extrabold mb-4">Welcome to Your Dashboard</h1>
    <p className="text-dark-light text-xl">Manage your resumes and career documents here.</p>
</div>;
const Blog = () => <div className="p-10"><h1>Resources & Blog</h1><p>Articles on career growth...</p></div>;

function App() {
  return (
    <AuthProvider>
      <ResumeProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-[#1E2532]">
            <Navbar />
            <main className="flex-grow bg-[#1E2532]">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/pricing" element={<Pricing />} />
                
                {/* Protected Routes */}
                <Route path="/templates" element={<ProtectedRoute><Templates /></ProtectedRoute>} />
                <Route path="/ats-checker" element={<ProtectedRoute><ATSChecker /></ProtectedRoute>} />
                <Route path="/builder" element={<ProtectedRoute><Builder /></ProtectedRoute>} />
                <Route path="/analyzer" element={<ProtectedRoute><Analyzer /></ProtectedRoute>} />
                <Route path="/feedback" element={<ProtectedRoute><Feedback /></ProtectedRoute>} />
                <Route path="/cover-letter" element={<ProtectedRoute><CoverLetter /></ProtectedRoute>} />
                <Route path="/portfolio" element={<ProtectedRoute><Portfolio /></ProtectedRoute>} />
                <Route path="/linkedin-optimizer" element={<ProtectedRoute><LinkedIn /></ProtectedRoute>} />
                <Route path="/interview-prep" element={<ProtectedRoute><InterviewPrep /></ProtectedRoute>} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/blog" element={<Blog />} />
              </Routes>
            </main>
          
          <footer className="bg-[#1E2532] text-white py-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-2xl font-extrabold mb-4">Resume <span className="text-primary">Guide</span></h3>
                <p className="text-slate-400 max-w-sm">The ultimate platform to build, optimize, and share your professional career story using AI-powered tools.</p>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-white">Product</h4>
                <ul className="space-y-2 text-slate-400">
                  <li>Resume Builder</li>
                  <li>ATS Checker</li>
                  <li>Templates</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-white">Support</h4>
                <ul className="space-y-2 text-slate-400">
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                  <li>Contact Us</li>
                </ul>
              </div>
            </div>
            <div className="mt-12 text-center text-slate-500 text-sm border-t border-white/5 pt-8">
              &copy; 2025 Resume Guide. All rights reserved.
            </div>
          </footer>
        </div>
      </Router>
      </ResumeProvider>
    </AuthProvider>
  );
}

export default App;
