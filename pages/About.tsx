import React from 'react';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { Phone, Users, Server, Globe } from 'lucide-react';

export const About: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="bg-white">
      <SEO 
        title={`About Dragon Support - ${content.phoneDisplay} | Independent Experts`}
        description={`Independent Dragon NaturallySpeaking help across the USA. We are a team of dedicated specialists resolving dictation software issues. Call ${content.phoneDisplay}.`}
      />

      <div className="bg-slate-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">About Our Service</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Dedicated to keeping your voice working for you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://picsum.photos/800/600?grayscale" 
              alt="Technical Team" 
              className="rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Who We Are</h2>
            <p className="text-slate-600 mb-6 leading-relaxed">
              We are a team of independent technical support specialists focused specifically on voice recognition software. We understand that for many professionals—doctors, lawyers, authors—Dragon NaturallySpeaking is not just software; it's a vital tool for daily productivity.
            </p>
            <p className="text-slate-600 mb-6 leading-relaxed">
              When Dragon fails, your workflow stops. That's where we come in. Unlike general IT support, we understand the nuances of user profiles, vocabulary files, and the complex integration between Dragon and Windows applications.
            </p>
            
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
              <p className="text-sm text-yellow-800 font-medium">
                {content.disclaimer}
              </p>
            </div>

            <a 
              href={`tel:+${content.phone}`} 
              className="inline-flex items-center gap-2 bg-brand-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-700 transition-colors"
            >
              <Phone size={20} />
              Contact Support: {content.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="text-center p-6 border rounded-xl">
            <Users className="mx-auto text-brand-600 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Personalized Care</h3>
            <p className="text-slate-600">We treat every user profile individually, ensuring we save your custom vocabularies.</p>
          </div>
          <div className="text-center p-6 border rounded-xl">
            <Server className="mx-auto text-brand-600 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">Remote Diagnostics</h3>
            <p className="text-slate-600">We use secure remote tools to see what you see and fix the issue directly.</p>
          </div>
          <div className="text-center p-6 border rounded-xl">
            <Globe className="mx-auto text-brand-600 mb-4" size={48} />
            <h3 className="text-xl font-bold mb-2">USA Nationwide</h3>
            <p className="text-slate-600">Serving clients across all 50 states with extended support hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
