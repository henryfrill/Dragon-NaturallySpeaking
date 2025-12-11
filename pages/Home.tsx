import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, CheckCircle, Shield, Clock } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { PATHS } from '../constants';

export const Home: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="flex flex-col min-h-screen">
      <SEO 
        title={`Dragon Support Assistance – Call ${content.phoneDisplay} | Independent Dictation Help`}
        description={`Fix Dragon NaturallySpeaking errors, Windows 11 issues, Outlook problems, and more. Call ${content.phoneDisplay}. Independent expert support.`}
      />

      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 lg:py-32 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Customer Support Call Center" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
              INDEPENDENT SUPPORT SERVICE
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Dragon NaturallySpeaking <br/> <span className="text-brand-400">Not Working?</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Expert troubleshooting for installation failures, profile corruption, and microphone issues. We get your dictation software back on track.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`tel:+${content.phone}`} 
                className="flex items-center justify-center gap-3 bg-white text-brand-700 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors"
              >
                <Phone size={24} />
                Call {content.phoneDisplay}
              </a>
              <Link 
                to={PATHS.SERVICES}
                className="flex items-center justify-center px-8 py-4 rounded-lg font-bold text-lg border-2 border-white text-white hover:bg-white/10 transition-colors"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-slate-50 py-12 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <CheckCircle size={32} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Expert Diagnosis</h3>
                <p className="text-sm text-slate-600">Specialized in Nuance software</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Shield size={32} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Secure Remote Help</h3>
                <p className="text-sm text-slate-600">Safe, guided troubleshooting</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
              <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                <Clock size={32} />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Fast Resolution</h3>
                <p className="text-sm text-slate-600">Minimize your downtime</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common Issues Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Common Dragon Issues We Resolve</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our technicians have seen it all. From Outlook integration failures to "Dragon stopped working" errors, we have the solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {content.services.slice(0, 6).map((service) => (
              <div key={service.id} className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <a href={`tel:+${content.phone}`} className="text-brand-600 font-semibold hover:underline flex items-center gap-2">
                  Get Help Now <Phone size={16} />
                </a>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to={PATHS.SERVICES} className="inline-flex items-center justify-center px-8 py-3 bg-slate-800 text-white rounded-lg font-semibold hover:bg-slate-700 transition-colors">
              See All Troubleshooting Services
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Bottom CTA for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-brand-600 text-white p-4 shadow-2xl z-40 flex items-center justify-between">
        <div className="text-sm font-medium">Need Assistance?</div>
        <a href={`tel:+${content.phone}`} className="bg-white text-brand-700 px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
          <Phone size={16} fill="currentColor" /> Call Now
        </a>
      </div>
    </div>
  );
};
