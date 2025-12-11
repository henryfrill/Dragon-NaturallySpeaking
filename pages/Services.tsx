import React from 'react';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { Settings, Cpu, Mic, AlertTriangle } from 'lucide-react';

export const Services: React.FC = () => {
  const { content } = useContent();

  const getIcon = (index: number) => {
    switch (index % 4) {
      case 0: return <Settings className="text-brand-500" size={32} />;
      case 1: return <AlertTriangle className="text-orange-500" size={32} />;
      case 2: return <Cpu className="text-blue-500" size={32} />;
      case 3: return <Mic className="text-purple-500" size={32} />;
      default: return <Settings className="text-brand-500" size={32} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO 
        title={`Dragon Services & Troubleshooting - ${content.phoneDisplay}`}
        description={`Full list of Dragon NaturallySpeaking repair services. From installation to complex error codes. Call ${content.phoneDisplay} for immediate help.`}
      />

      <div className="bg-brand-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Support Services</h1>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg">
            Comprehensive troubleshooting for Dragon Professional, Home, and Legal editions.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.services.map((service, idx) => (
            <div key={service.id} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all flex gap-6">
              <div className="shrink-0 pt-1">
                {getIcon(idx)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="flex items-center gap-2">
                    <div className="h-px bg-gray-200 flex-grow"></div>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Solution</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">
                    Call <a href={`tel:+${content.phone}`} className="text-brand-600 font-bold hover:underline">{content.phoneDisplay}</a> for a technician to guide you through this fix.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg border border-brand-100 text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Don't see your specific error?</h2>
          <p className="text-slate-600 mb-8">
            Dragon errors can be cryptic. If you are experiencing a "COM returned an unexpected error code" or general unresponsiveness, we can diagnose it live.
          </p>
          <a 
            href={`tel:+${content.phone}`} 
            className="inline-block bg-brand-600 text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg hover:bg-brand-700 transition-transform hover:scale-105"
          >
            Call {content.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
};
