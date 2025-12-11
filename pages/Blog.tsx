import React from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { PATHS } from '../constants';
import { ArrowRight, Calendar } from 'lucide-react';

export const Blog: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="bg-white min-h-screen">
      <SEO 
        title={`Dragon Troubleshooting Blog - ${content.phoneDisplay}`}
        description={`Articles, tips, and fixes for Dragon NaturallySpeaking users. Learn how to solve common errors. Call ${content.phoneDisplay} for support.`}
      />

      <div className="bg-slate-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Troubleshooting Knowledge Base</h1>
          <p className="text-slate-600">Latest guides and fixes from our technicians.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {content.blogPosts.map((post) => (
            <article key={post.id} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                <Calendar size={16} />
                <time>{post.date}</time>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                <Link to={`${PATHS.BLOG}/${post.slug}`} className="hover:text-brand-600">
                  {post.title}
                </Link>
              </h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              <Link 
                to={`${PATHS.BLOG}/${post.slug}`} 
                className="inline-flex items-center gap-2 text-brand-600 font-bold hover:text-brand-800"
              >
                Read Troubleshooting Guide <ArrowRight size={18} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
