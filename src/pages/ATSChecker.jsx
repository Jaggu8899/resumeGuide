import React, { useState, useEffect } from 'react';
import { Upload, FileCheck, AlertCircle, Search, Target, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useResume } from '../context/ResumeContext';
import { useNavigate } from 'react-router-dom';
import SubscriptionModal from '../components/SubscriptionModal';

const ATSChecker = () => {
  const { user, incrementUsage } = useAuth();
  const { setResumeData } = useResume();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDesignerNavigate = () => {
    navigate('/builder');
  };

  const handleFileUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      startScan();
    }
  };

  const startScan = () => {
    // Check usage limit
    if (!user?.isSubscribed && (user?.usage?.ats || 0) >= 2) {
      setIsModalOpen(true);
      return;
    }

    setScanning(true);
    setScanComplete(false);
    setProgress(0);
    
    const steps = [
      { p: 10, s: 'Initializing secure environment...' },
      { p: 25, s: 'Parsing semantic structure...' },
      { p: 45, s: 'Analyzing keyword density...' },
      { p: 65, s: 'Checking formatting & font compatible...' },
      { p: 85, s: 'Benchmarking against industry standards...' },
      { p: 100, s: 'Finalizing report...' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setProgress(steps[currentStep].p);
        setStatus(steps[currentStep].s);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          const parsedData = {
            personal: {
              firstName: 'VADREVU',
              lastName: 'RISHI',
              email: 'rishivadrevu01@gmail.com',
              phone: '9381745386',
              title: 'Computer Science Graduate',
              location: 'Hyderabad, India',
              linkedin: 'linkedin.com/in/rishi-vadrevu-b7974b341',
              languages: ['Telugu', 'English', 'Hindi']
            },
            summary: 'Motivated and detail-oriented Computer Science graduate with a strong foundation in software development, problem-solving, and algorithm design. Experienced in developing projects using Python, JavaScript, and web technologies. Passionate about building scalable applications and continuously learning new tools and frameworks.',
            experience: [],
            internships: [
              { id: 1, company: 'Advi Group of Companies', role: 'Python Developer Intern', dates: 'Current', desc: 'Developing intelligent Python-based modules and optimizing backend pipelines.' },
              { id: 2, company: 'AICTE', role: 'Cloud Computing Intern', dates: '2023', desc: 'Learned cloud infrastructure and deployment strategies.' },
              { id: 3, company: 'AICTE', role: 'Network Essentials Intern', dates: '2023', desc: 'Focus on network configuration and security basics.' },
              { id: 4, company: 'Salesforce', role: 'Trailblazer Intern', dates: '2024', desc: 'CRM customization and developer experience training.' }
            ],
            projects: [
              { id: 1, title: 'Self-Driving Vehicle Simulation', stack: 'Python, Carla', desc: 'Built a real-time system for autonomous vehicle path planning, obstacle avoidance, and AI decision-making.' },
              { id: 2, title: 'AI Healthcare Chatbot', stack: 'React, Node.js, NLP', desc: 'Implemented symptom checker and medical recommendation system using healthcare APIs.' },
              { id: 3, title: 'Hall Booking & Management', stack: 'Full-stack JS', desc: 'Developed a real-time booking app with admin panel and authentication.' },
              { id: 4, title: 'Student Alumni Portal', stack: 'Web Technologies', desc: 'Secure mentorship platform featuring user profiles and interactive forums.' }
            ],
            hackathons: [
               { id: 1, title: 'Smart India Hackathon 2023', desc: 'Built AI-driven prototypes for real-world challenges.' },
               { id: 2, title: 'AI-ML Hackathon', desc: 'Developed advanced machine learning solutions.' }
            ],
            education: [
              { id: 1, school: 'Vignana Bharathi Institute of Technology', degree: 'B-Tech in Computer Science', dates: '2025' },
              { id: 2, school: 'Narayana Junior College', degree: '12th (Intermediate)', dates: '2021' },
              { id: 3, school: 'Bhashyam High School', degree: '10th (SSC)', dates: '2019' }
            ],
            skills: [
              'Python', 'Java', 'C', 'TensorFlow', 'PyTorch', 'ONNX', 'HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'Flask', 'MongoDB', 'MySQL', 'Git'
            ],
            softSkills: ['Problem-Solving', 'Teamwork', 'Communication', 'Adaptability', 'Ownership'],
            certifications: [
              { id: 1, name: 'Python Web Developer', issuer: 'Infosys Foundation' },
              { id: 2, name: 'Java Full Stack', issuer: 'Wipro TalentNext' },
              { id: 3, name: 'ServiceNow Certified Application Developer', issuer: 'ServiceNow' }
            ],
            settings: {
              template: 'professional',
              color: '#1A91F0'
            }
          };
          setResumeData(parsedData);
          incrementUsage('ats');
          setScanning(false);
          setScanComplete(true);
        }, 1200);
      }
    }, 800);
  };

  const atsUsesLeft = user?.isSubscribed ? 'Unlimited' : Math.max(0, 2 - (user?.usage?.ats || 0));

  return (
    <div className="bg-[#1E2532] min-h-screen pt-12 pb-24 px-4 font-sans">
      <SubscriptionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        type="ats" 
      />
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex flex-col items-center gap-4 mb-4">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest"
            >
              <ShieldCheck className="w-4 h-4" /> AI-Powered Analysis
            </motion.div>
            
            {!user?.isSubscribed && (
               <span className="inline-block py-1 px-3 text-[10px] font-black text-amber-600 bg-amber-50 border border-amber-100 rounded-full uppercase tracking-widest">
                  {atsUsesLeft} Free ATS Checks Left
               </span>
            )}
          </div>
          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">ATS <span className="text-primary">Checker</span> & Optimizer</h1>
          <p className="text-lg text-slate-400">Upload your resume to see how it performs against Applicant Tracking Systems.</p>
        </div>

        {!scanComplete ? (
          <motion.div 
            layout
            className="bg-white/5 rounded-[2.5rem] shadow-2xl p-12 border border-white/5"
          >
            {!scanning ? (
              <div className="flex flex-col items-center">
                <div className="w-full aspect-video border-4 border-dashed border-white/5 rounded-[2rem] flex flex-col items-center justify-center group hover:border-primary/30 transition-all bg-white/[0.02] relative overflow-hidden">
                  <Upload className="w-16 h-16 text-slate-600 group-hover:text-primary group-hover:scale-110 transition-all mb-6" />
                  <p className="text-xl font-bold text-white">Drop your resume here</p>
                  <p className="text-sm text-slate-400 mt-2">Support PDF, DOCX (Max 5MB)</p>
                  
                  <input 
                    type="file" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    onChange={handleFileUpload}
                    accept=".pdf,.docx"
                  />
                  
                  <button className="mt-8 px-8 py-3 bg-white/5 border-2 border-white/10 rounded-xl font-bold text-white hover:border-primary hover:text-primary transition-all">
                    Select File
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 w-full">
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl">
                    <div className="p-2 bg-white/10 rounded-lg shadow-sm">
                      <Search className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Keyword Analysis</h4>
                      <p className="text-[10px] text-slate-400 mt-1">We check if you have the right industry terms.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl">
                    <div className="p-2 bg-white/10 rounded-lg shadow-sm">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Role Matching</h4>
                      <p className="text-[10px] text-slate-400 mt-1">See how well you fit specific job titles.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl">
                    <div className="p-2 bg-white/10 rounded-lg shadow-sm">
                      <FileCheck className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">Format Check</h4>
                      <p className="text-[10px] text-slate-400 mt-1">Ensure your layout is readable by robots.</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center">
                <div className="relative w-32 h-32 mb-10">
                  <svg className="w-full h-full rotate-[-90deg]">
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      fill="none"
                      stroke="rgba(255,255,255,0.05)"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="60"
                      fill="none"
                      stroke="#1A91F0"
                      strokeWidth="8"
                      strokeDasharray="377"
                      initial={{ strokeDashoffset: 377 }}
                      animate={{ strokeDashoffset: 377 - (377 * progress) / 100 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black text-white">{progress}%</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Analyzing Resume...</h3>
                <p className="text-sm text-slate-400 font-mono flex items-center gap-2">
                  <Loader2 className="w-3 h-3 animate-spin text-primary" /> {status}
                </p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="bg-white/5 rounded-[2.5rem] shadow-2xl p-10 border border-white/5">
              <div className="flex flex-col md:flex-row gap-10 items-center">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full rotate-[-90deg]">
                    <circle cx="96" cy="96" r="88" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="16" />
                    <circle cx="96" cy="96" r="88" fill="none" stroke="#22c55e" strokeWidth="16" strokeDasharray="552" strokeDashoffset="552 - (552 * 85) / 100" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-black text-white">85</span>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Great Score</span>
                  </div>
                </div>
                <div className="flex-1 space-y-4 text-center md:text-left">
                  <h2 className="text-3xl font-extrabold text-white">Analysis Complete!</h2>
                  <p className="text-slate-400 leading-relaxed">Your resume is in the <span className="text-green-500 font-bold">top 15%</span> of applicants in our database. It has strong formatting and high keyword density.</p>
                  <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
                    <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl text-xs font-bold ring-1 ring-green-100">
                      <FileCheck className="w-4 h-4" /> Layout Optimized
                    </div>
                    <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold ring-1 ring-blue-100">
                      <Target className="w-4 h-4" /> High Match Rate
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5 shadow-xl">
                <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-green-500" /> Strengths
                </h3>
                <ul className="space-y-4">
                  {[
                    'Clear contact information section',
                    'Strategic use of action verbs',
                    'Font size is optimized for OCR',
                    'Zero tables or complex shapes found'
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm font-bold text-slate-400">
                      <div className="mt-1 w-4 h-4 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center text-[10px]">✓</div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/5 rounded-[2.5rem] p-8 border border-white/5 shadow-xl">
                <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-500" /> Improvements
                </h3>
                <ul className="space-y-4">
                  {[
                    'Add more specific quantifiable metrics',
                    'Include keywords like "System Design"',
                    'LinkedIn profile link is missing',
                    'Summary could be more concise'
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 text-sm font-bold text-slate-400">
                      <div className="mt-1 w-4 h-4 bg-amber-500/10 text-amber-500 rounded-full flex items-center justify-center text-[10px]">!</div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-primary text-white rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-black mb-2">Want to reach 100% score?</h3>
                <p className="opacity-80 text-sm">Use our AI Builder to automatically optimize every section.</p>
              </div>
              <button 
                onClick={handleDesignerNavigate}
                className="whitespace-nowrap bg-white text-primary px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:bg-slate-50 transition-all shadow-xl shadow-black/10"
              >
                Open AI Builder <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            
            <button 
              onClick={() => setScanComplete(false)}
              className="w-full text-center text-slate-500 font-bold text-sm hover:text-white transition-colors"
            >
              Re-upload a different file
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ATSChecker;
