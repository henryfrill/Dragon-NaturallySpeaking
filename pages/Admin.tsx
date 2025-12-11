import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { Save, Edit2, AlertCircle } from 'lucide-react';

export const Admin: React.FC = () => {
  const { content, updateGlobal, updateService, updateBlogPost } = useContent();
  const [activeTab, setActiveTab] = useState<'general' | 'services' | 'blog'>('general');

  // Simple state to show "saved" feedback
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = () => {
    setNotification("Changes saved successfully!");
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <SEO title="Admin Dashboard" description="Manage site content" />

      {/* Admin Header */}
      <div className="bg-slate-800 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Edit2 size={20} /> Content Management System
          </h1>
          <div className="text-sm bg-slate-700 px-3 py-1 rounded">
            User: Admin
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6">
        {notification && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4">
            {notification}
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Sidebar */}
          <div className="w-full md:w-64 bg-white rounded-lg shadow p-4 h-fit">
            <nav className="space-y-2">
              <button 
                onClick={() => setActiveTab('general')}
                className={`w-full text-left px-4 py-2 rounded ${activeTab === 'general' ? 'bg-brand-100 text-brand-700 font-bold' : 'hover:bg-gray-50'}`}
              >
                General Settings
              </button>
              <button 
                onClick={() => setActiveTab('services')}
                className={`w-full text-left px-4 py-2 rounded ${activeTab === 'services' ? 'bg-brand-100 text-brand-700 font-bold' : 'hover:bg-gray-50'}`}
              >
                Services List
              </button>
              <button 
                onClick={() => setActiveTab('blog')}
                className={`w-full text-left px-4 py-2 rounded ${activeTab === 'blog' ? 'bg-brand-100 text-brand-700 font-bold' : 'hover:bg-gray-50'}`}
              >
                Blog Posts
              </button>
            </nav>
            <div className="mt-8 p-4 bg-yellow-50 rounded border border-yellow-200 text-xs text-yellow-800">
              <div className="flex items-center gap-1 font-bold mb-1"><AlertCircle size={12}/> Note:</div>
              Changes are live immediately in this session.
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 bg-white rounded-lg shadow p-8">
            
            {/* GENERAL SETTINGS */}
            {activeTab === 'general' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold border-b pb-2">General Settings</h2>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number (Display)</label>
                  <input 
                    type="text" 
                    value={content.phoneDisplay}
                    onChange={(e) => updateGlobal({ phoneDisplay: e.target.value })}
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Raw Phone (for tel: links)</label>
                  <input 
                    type="text" 
                    value={content.phone}
                    onChange={(e) => updateGlobal({ phone: e.target.value })}
                    className="w-full border p-2 rounded focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Global Disclaimer</label>
                  <textarea 
                    value={content.disclaimer}
                    onChange={(e) => updateGlobal({ disclaimer: e.target.value })}
                    className="w-full border p-2 rounded h-24 focus:ring-2 focus:ring-brand-500 outline-none"
                  />
                </div>

                <button onClick={showNotification} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  <Save size={18} /> Save Settings
                </button>
              </div>
            )}

            {/* SERVICES EDITING */}
            {activeTab === 'services' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold border-b pb-2">Edit Services</h2>
                {content.services.map((service) => (
                  <div key={service.id} className="border p-4 rounded bg-gray-50">
                     <div className="mb-2">
                      <label className="text-xs font-bold uppercase text-gray-500">Service Title</label>
                      <input 
                        type="text" 
                        value={service.title}
                        onChange={(e) => updateService(service.id, { title: e.target.value })}
                        className="w-full border p-2 rounded bg-white"
                      />
                     </div>
                     <div>
                      <label className="text-xs font-bold uppercase text-gray-500">Description</label>
                      <textarea 
                        value={service.description}
                        onChange={(e) => updateService(service.id, { description: e.target.value })}
                        className="w-full border p-2 rounded bg-white"
                      />
                     </div>
                  </div>
                ))}
                <button onClick={showNotification} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  <Save size={18} /> Save All Services
                </button>
              </div>
            )}

            {/* BLOG EDITING */}
            {activeTab === 'blog' && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold border-b pb-2">Edit Blog Posts</h2>
                {content.blogPosts.map((post) => (
                  <div key={post.id} className="border p-4 rounded bg-gray-50">
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label className="text-xs font-bold uppercase text-gray-500">Title</label>
                        <input 
                          type="text" 
                          value={post.title}
                          onChange={(e) => updateBlogPost(post.id, { title: e.target.value })}
                          className="w-full border p-2 rounded bg-white"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase text-gray-500">Excerpt</label>
                        <textarea 
                          value={post.excerpt}
                          onChange={(e) => updateBlogPost(post.id, { excerpt: e.target.value })}
                          className="w-full border p-2 rounded bg-white h-20"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold uppercase text-gray-500">Full Content</label>
                        <textarea 
                          value={post.content}
                          onChange={(e) => updateBlogPost(post.id, { content: e.target.value })}
                          className="w-full border p-2 rounded bg-white h-32"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button onClick={showNotification} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                  <Save size={18} /> Save Blog Posts
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
