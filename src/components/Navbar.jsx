import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav className="bg-[#1E2532]/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <FileText className="text-primary w-8 h-8" />
              <span className="text-2xl font-extrabold text-white tracking-tight">
                Resume <span className="text-primary">Guide</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/templates" className="text-slate-300 hover:text-primary font-bold text-sm uppercase tracking-widest transition-colors">Templates</Link>
            <Link to="/ats-checker" className="text-slate-300 hover:text-primary font-bold text-sm uppercase tracking-widest transition-colors">ATS Checker</Link>
            <Link to="/pricing" className="text-slate-300 hover:text-primary font-bold text-sm uppercase tracking-widest transition-colors">Pricing</Link>
            <Link to="/dashboard" className="text-slate-300 hover:text-primary font-bold text-sm uppercase tracking-widest transition-colors">Dashboard</Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1E2532] border-t border-white/5 px-4 pt-4 pb-8 space-y-3">
          <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-white font-bold text-sm uppercase tracking-widest bg-white/5 rounded-xl">Dashboard</Link>
          <Link to="/templates" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-slate-300 font-bold text-sm uppercase tracking-widest">Templates</Link>
          <Link to="/ats-checker" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-slate-300 font-bold text-sm uppercase tracking-widest">ATS Checker</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
