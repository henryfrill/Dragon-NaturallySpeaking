import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ContentProvider } from './context/ContentContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { Contact } from './pages/Contact';
import { Admin } from './pages/Admin';
import { PATHS } from './constants';

const App: React.FC = () => {
  return (
    <ContentProvider>
      <HashRouter>
        <Routes>
          {/* Public Pages wrapped in Layout */}
          <Route path={PATHS.HOME} element={<Layout><Home /></Layout>} />
          <Route path={PATHS.ABOUT} element={<Layout><About /></Layout>} />
          <Route path={PATHS.SERVICES} element={<Layout><Services /></Layout>} />
          <Route path={PATHS.BLOG} element={<Layout><Blog /></Layout>} />
          <Route path={`${PATHS.BLOG}/:slug`} element={<Layout><BlogPost /></Layout>} />
          <Route path={PATHS.CONTACT} element={<Layout><Contact /></Layout>} />
          
          {/* Admin Dashboard (No Layout for full screen/different nav) */}
          <Route path={PATHS.ADMIN} element={<Admin />} />
        </Routes>
      </HashRouter>
    </ContentProvider>
  );
};

export default App;
