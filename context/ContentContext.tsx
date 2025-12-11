import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SiteContent, ServiceItem, BlogPost } from '../types';
import { INITIAL_CONTENT } from '../constants';

interface ContentContextType {
  content: SiteContent;
  updateService: (id: string, updates: Partial<ServiceItem>) => void;
  updateBlogPost: (id: string, updates: Partial<BlogPost>) => void;
  updateGlobal: (updates: Partial<SiteContent>) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(INITIAL_CONTENT);

  const updateService = (id: string, updates: Partial<ServiceItem>) => {
    setContent(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  };

  const updateBlogPost = (id: string, updates: Partial<BlogPost>) => {
    setContent(prev => ({
      ...prev,
      blogPosts: prev.blogPosts.map(b => b.id === id ? { ...b, ...updates } : b)
    }));
  };

  const updateGlobal = (updates: Partial<SiteContent>) => {
    setContent(prev => ({ ...prev, ...updates }));
  };

  return (
    <ContentContext.Provider value={{ content, updateService, updateBlogPost, updateGlobal }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) throw new Error("useContent must be used within a ContentProvider");
  return context;
};