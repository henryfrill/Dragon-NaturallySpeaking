import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ShieldAlert } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { PATHS } from '../constants';

export const Header: React.FC = () => {
  const { content } = useContent();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-brand-600 font-bold" : "text-gray-600 hover:text-brand-600";

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top Bar - Disclaimer */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 text-center">
        <div className="container mx-auto flex items-center justify-center gap-2">
            <ShieldAlert size={14} className="text-yellow-500" />
            <p>{content.disclaimer}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to={PATHS.HOME} className="flex flex-col">
            <span className="text-2xl font-bold text-slate-800 leading-none">DRAGON</span>
            <span className="text-sm font-semibold text-brand-600 uppercase tracking-widest">Support Assistance</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to={PATHS.HOME} className={isActive(PATHS.HOME)}>Home</Link>
            <Link to={PATHS.ABOUT} className={isActive(PATHS.ABOUT)}>About</Link>
            <Link to={PATHS.SERVICES} className={isActive(PATHS.SERVICES)}>Services</Link>
            <Link to={PATHS.BLOG} className={isActive(PATHS.BLOG)}>Blog</Link>
            <Link to={PATHS.CONTACT} className={isActive(PATHS.CONTACT)}>Contact</Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a 
              href={`tel:+${content.phone}`} 
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full font-bold transition-all shadow-lg hover:shadow-xl animate-pulse"
            >
              <Phone size={18} fill="currentColor" />
              <span>{content.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-slate-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg">
          <div className="flex flex-col p-4 space-y-4">
            <Link to={PATHS.HOME} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-700">Home</Link>
            <Link to={PATHS.ABOUT} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-700">About</Link>
            <Link to={PATHS.SERVICES} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-700">Services</Link>
            <Link to={PATHS.BLOG} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-700">Blog</Link>
            <Link to={PATHS.CONTACT} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-700">Contact</Link>
            <a 
              href={`tel:+${content.phone}`} 
              className="flex justify-center items-center gap-2 bg-brand-600 text-white py-3 rounded-lg font-bold"
            >
              <Phone size={20} fill="currentColor" />
              Call {content.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
