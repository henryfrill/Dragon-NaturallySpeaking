import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { SEO } from '../components/SEO';
import { PATHS } from '../constants';
import { ChevronLeft, Phone } from 'lucide-react';

export const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useContent();
  const post = content.blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Article Not Found</h1>
        <Link to={PATHS.BLOG} className="text-brand-600 mt-4 inline-block">Return to Blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <SEO 
        title={`${post.title} - Call ${content.phoneDisplay}`}
        description={`${post.excerpt} Call ${content.phoneDisplay} for assistance.`}
      />

      <div className="container mx-auto px-4 py-12">
        <Link to={PATHS.BLOG} className="inline-flex items-center text-slate-500 hover:text-brand-600 mb-8">
          <ChevronLeft size={20} /> Back to Articles
        </Link>

        <article className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">{post.title}</h1>
          <p className="text-slate-500 mb-8 border-b pb-8">Published on {post.date}</p>
          
          <div className="prose prose-lg text-slate-700 max-w-none">
            {/* Simulating rich text content */}
            <p className="text-xl leading-relaxed mb-6">{post.excerpt}</p>
            <div className="bg-slate-50 p-6 rounded-lg border-l-4 border-brand-500 my-8">
              <h3 className="font-bold text-slate-900 text-lg mb-2">Need Help Applying This Fix?</h3>
              <p className="mb-4">Changing Windows registry settings or system files can be risky. Our technicians can do this for you remotely.</p>
              <a href={`tel:+${content.phone}`} className="flex items-center gap-2 font-bold text-brand-700">
                <Phone size={20} /> Call {content.phoneDisplay}
              </a>
            </div>
            <p className="mb-6">{post.content}</p>
            <p className="mb-6">
              If the steps above did not resolve the "Dragon not working" error, it may be due to a deeper conflict with your antivirus or a corrupted user profile.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};
