import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { Blog } from './pages/Blog';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { NotFound } from './pages/NotFound';
import { APP_PAGES } from './constants';

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path={APP_PAGES.HOME.path} element={<Home />} />
        <Route path={APP_PAGES.ABOUT.path} element={<About />} />
        <Route path={APP_PAGES.SERVICES.path} element={<Services />} />
        <Route path={APP_PAGES.CONTACT.path} element={<Contact />} />
        <Route path={APP_PAGES.BLOG.path} element={<Blog />} />
        <Route path={`${APP_PAGES.BLOG.path}/:slug`} element={<BlogPostDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
};

export default App;