import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { PATHS } from '../constants';

export const Footer: React.FC = () => {
  const { content } = useContent();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">DRAGON SUPPORT</h3>
            <p className="text-sm mb-4">
              Providing expert, independent diagnostics and troubleshooting for speech recognition software across the USA.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to={PATHS.HOME} className="hover:text-brand-500">Home</Link></li>
              <li><Link to={PATHS.ABOUT} className="hover:text-brand-500">About Us</Link></li>
              <li><Link to={PATHS.SERVICES} className="hover:text-brand-500">Services</Link></li>
              <li><Link to={PATHS.BLOG} className="hover:text-brand-500">Troubleshooting Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Common Issues</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to={PATHS.SERVICES} className="hover:text-brand-500">Dragon not working</Link></li>
              <li><Link to={PATHS.SERVICES} className="hover:text-brand-500">Install Issues</Link></li>
              <li><Link to={PATHS.SERVICES} className="hover:text-brand-500">Outlook Conflicts</Link></li>
              <li><Link to={PATHS.SERVICES} className="hover:text-brand-500">Windows 11 Fixes</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 text-brand-500 shrink-0" size={18} />
                <span>Serving Customers Nationwide (USA)</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-500 shrink-0" size={18} />
                <a href={`tel:+${content.phone}`} className="hover:text-white font-bold">{content.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-500 shrink-0" size={18} />
                <a href="mailto:support@dragonservices.com" className="hover:text-white">help@dragonsupport.independent</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-6 mt-6 text-center">
          <div className="bg-slate-800 p-4 rounded-lg mb-6 border border-slate-600">
            <h4 className="text-white font-bold text-sm mb-2 uppercase tracking-wide">Disclaimer</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {content.disclaimer} Dragon NaturallySpeaking® is a registered trademark of Nuance Communications, Inc. We are a third-party technical support provider.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Independent Dragon Support. All rights reserved. 
            <Link to={PATHS.ADMIN} className="ml-4 opacity-50 hover:opacity-100">Admin Login</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};
