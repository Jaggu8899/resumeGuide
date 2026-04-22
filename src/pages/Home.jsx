import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, Search, Zap, Layout, ShieldCheck, Upload } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';

const Hero = ({ onUpload }) => {
  return (
    <section className="relative pt-20 pb-40 overflow-hidden bg-[#1E2532]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-20 lg:mb-0">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold text-primary bg-primary/10 rounded-full uppercase tracking-widest">
                New: AI Resume Score 2.0
              </span>
              <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-8 leading-[1.1]">
                Build a <span className="text-primary underline decoration-primary/20 decoration-8 underline-offset-8">job-winning</span> resume in minutes.
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed max-w-lg">
                The most advanced resume platform with real-time ATS scoring, AI-powered suggestions, and pixel-perfect templates.
              </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/builder" className="flex items-center justify-center gap-2 px-10 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-hover transition-all text-xl shadow-2xl shadow-primary/40 group">
                    Build From Scratch <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              <div className="mt-12 flex items-center gap-8 text-slate-400 text-sm font-bold uppercase tracking-wider opacity-60">
                <div className="flex items-center gap-2"><CheckCircle className="text-green-500 w-5 h-5" /> ATS-Friendly</div>
                <div className="flex items-center gap-2"><CheckCircle className="text-green-500 w-5 h-5" /> Expert Approved</div>
              </div>
            </motion.div>
          </div>
          
          <div className="w-full lg:w-1/2 px-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
               <div className="bg-white/[0.03] border border-white/5 rounded-[3.5rem] p-8 md:p-12 backdrop-blur-md shadow-2xl relative group overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none"></div>
                  
                  <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-white mb-2">Already have a resume?</h2>
                    <p className="text-slate-400 font-medium">Extract your data & auto-fill in seconds.</p>
                  </div>

                  <label 
                     htmlFor="home-import-upload"
                     className="flex flex-col items-center justify-center w-full aspect-square md:aspect-video bg-[#131821] border-4 border-dashed border-white/5 rounded-[3rem] p-10 cursor-pointer overflow-hidden relative group/dropzone hover:border-primary/40 transition-all shadow-inner"
                  >
                     <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover/dropzone:opacity-100 transition-opacity"></div>
                     <input 
                       type="file" 
                       id="home-import-upload"
                       className="hidden" 
                       onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0].name)}
                     />
                     <div className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-primary rounded-[2.2rem] flex items-center justify-center shadow-2xl shadow-primary/40 mb-8 group-hover/dropzone:scale-110 group-hover/dropzone:rotate-3 transition-all duration-500">
                           <Upload className="w-10 h-10 text-white" />
                        </div>
                        <span className="text-2xl font-black text-white mb-2 tracking-tight">Drop your resume</span>
                        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">or click to browse</span>
                        
                        <div className="flex items-center gap-4 text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
                           <span>PDF</span>
                           <span className="w-1 h-1 rounded-full bg-white/20"></span>
                           <span>DOCX</span>
                           <span className="w-1 h-1 rounded-full bg-white/20"></span>
                           <span>MAX 10MB</span>
                        </div>
                     </div>
                  </label>
               </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
    const featureList = [
        { icon: <Zap className="text-primary" />, title: "AI-Powered Feedback", desc: "Get real-time suggestions to improve your resume content and structure." },
        { icon: <ShieldCheck className="text-primary" />, title: "ATS-Friendly Optimization", desc: "Our templates are tested against the most common Applicant Tracking Systems." },
        { icon: <Layout className="text-primary" />, title: "Premium Templates", desc: "Choose from 20+ professionally designed layouts tailored for every industry." },
        { icon: <Search className="text-primary" />, title: "Job Description Match", desc: "Paste a job description and see how well your resume matches the requirements." }
    ];

    return (
        <section className="py-24 bg-[#1E2532] border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl font-extrabold text-white mb-4">Everything you need to get hired.</h2>
                    <p className="text-lg text-slate-400">Our platform combines industry expertise with cutting-edge AI to guide you at every step.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featureList.map((f, i) => (
                        <div key={i} className="bg-white/5 p-8 rounded-2xl shadow-sm border border-white/5 hover:bg-white/10 transition-all group">
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">{f.icon}</div>
                            <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                            <p className="text-slate-400">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

import { useAuth } from '../context/AuthContext';
import SubscriptionModal from '../components/SubscriptionModal';

const Home = () => {
  const { setResumeData } = useResume();
  const { isAuthenticated, user, incrementUsage } = useAuth();
  const navigate = useNavigate();
  const [isParsing, setIsParsing] = React.useState(false);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Redirect removed to make landing page public for everyone

  // Removed forced login screen for landing page

  const extractNameFromFileName = (fileName) => {
    let name = fileName.split('.').slice(0, -1).join('.');
    name = name.replace(/resume|cv|portfolio|final|version|v\d+/gi, '').trim();
    name = name.replace(/[_\-]/g, ' ').trim();
    const words = name.split(/\s+/).filter(w => w.length > 0);
    if (words.length === 0) return { first: 'Guest', last: 'User' };
    if (words.length === 1) return { first: words[0], last: '' };
    return { first: words[0], last: words.slice(1).join(' ') };
  };

  const handleMockUpload = (fileName) => {
    // Check usage limit
    if (!user?.isSubscribed && (user?.usage?.uploads || 0) >= 2) {
      setIsModalOpen(true);
      return;
    }

    setIsParsing(true);
    const { first, last } = extractNameFromFileName(fileName);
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
      
      incrementUsage('uploads');
      setResumeData(parsedData);
      setIsParsing(false);
      navigate('/builder');
    }, 2000);
  };

  const uploadUsesLeft = user?.isSubscribed ? 'Unlimited' : Math.max(0, 2 - (user?.usage?.uploads || 0));

  return (
    <div className="relative">
      <SubscriptionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        type="upload" 
      />
      
      {/* Parsing Overlay */}
      <AnimatePresence>
        {isParsing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-dark-main/90 backdrop-blur-md flex flex-col items-center justify-center text-white p-6"
          >
            <div className="w-20 h-20 border-4 border-primary border-t-transparent rounded-full animate-spin mb-8 shadow-2xl shadow-primary/40"></div>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-black mb-4 tracking-tight"
            >
              Analyzing Your Resume...
            </motion.h2>
            <p className="text-slate-400 text-center max-w-sm">Our AI is extracting your personal details, experience, and skills to build your profile.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <Hero onUpload={handleMockUpload} />
      <Features />
    </div>
  );
};

export default Home;
