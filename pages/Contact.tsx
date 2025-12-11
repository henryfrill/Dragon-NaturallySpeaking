import React from 'react';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { Phone, Mail, Clock, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="bg-slate-50 min-h-screen">
      <SEO 
        title={`Contact Dragon Support - ${content.phoneDisplay}`}
        description={`Get in touch with independent Dragon support experts. Call ${content.phoneDisplay} or send us a message. Fast response times.`}
      />

      <div className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-slate-300">We are ready to assist you.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-slate-800">Get Immediate Help</h2>
            <p className="text-slate-600 text-lg">
              For the fastest resolution to your Dragon NaturallySpeaking issues, we recommend calling our support line directly.
            </p>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">Phone Support</h3>
                  <p className="text-slate-500 mb-2">Available Mon-Fri, 9am - 8pm EST</p>
                  <a href={`tel:+${content.phone}`} className="text-2xl font-bold text-brand-600 hover:underline">
                    {content.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">Email Us</h3>
                  <p className="text-slate-500 mb-2">Response within 24 hours</p>
                  <a href="mailto:support@dragonservices.com" className="text-lg text-brand-600 hover:underline">
                    support@dragonservices.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-brand-100 p-3 rounded-full text-brand-600">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">Hours of Operation</h3>
                  <p className="text-slate-600">Monday - Friday: 9:00 AM - 8:00 PM EST</p>
                  <p className="text-slate-600">Saturday: 10:00 AM - 4:00 PM EST</p>
                  <p className="text-slate-600">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <MessageSquare className="text-brand-500" /> Send a Message
            </h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Issue Type</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none">
                  <option>Dragon Installation Failed</option>
                  <option>Microphone Not Detected</option>
                  <option>Error Code / Crashing</option>
                  <option>Outlook / Word Integration</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                <textarea rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Please describe your problem..."></textarea>
              </div>
              <button className="w-full bg-brand-600 text-white font-bold py-4 rounded-lg hover:bg-brand-700 transition-colors">
                Request Callback
              </button>
              <p className="text-xs text-center text-slate-400 mt-4">
                By submitting this form, you agree to be contacted by an independent support technician.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
