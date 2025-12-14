import React from 'react';
import { NavLink } from 'react-router-dom';
import { APP_PAGES, BLOG_POSTS, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE } from '../constants';
import { SEO } from '../components/SEO';

export const Blog: React.FC = () => {
  return (
    <>
      <SEO
        title={APP_PAGES.BLOG.titleTemplate}
        description={APP_PAGES.BLOG.descriptionTemplate}
      />

      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-700 to-blue-900 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            McAfee Support Blog
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Stay informed with our latest tips, troubleshooting guides, and expert advice
            to maximize your McAfee protection and resolve common issues.
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
          >
            Need Help Now? Call {DISPLAY_PHONE}
          </a>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-12">
            Latest Articles & Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {BLOG_POSTS.map((post) => (
              <div key={post.slug} className="bg-white rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.imageAlt}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-blue-800 mb-3">
                    <NavLink
                      to={`${APP_PAGES.BLOG.path}/${post.slug}`}
                      className="hover:text-blue-600 transition-colors duration-200"
                    >
                      {post.title}
                    </NavLink>
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Published on: {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <NavLink
                    to={`${APP_PAGES.BLOG.path}/${post.slug}`}
                    className="inline-flex items-center text-blue-600 hover:text-blue-800 font-semibold transition-colors duration-200"
                    aria-label={`Read full article: ${post.title}`}
                  >
                    Read More
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
          {BLOG_POSTS.length === 0 && (
            <p className="text-center text-gray-600 text-xl mt-8">No blog posts available yet. Check back soon!</p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-800 text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Can't Find Your Answer?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            Our support team is ready to provide personalized assistance for any McAfee concern.
          </p>
          <a
            href={`tel:${CUSTOMER_SERVICE_PHONE}`}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-xl"
          >
            Call McAfee Support: {DISPLAY_PHONE}
          </a>
        </div>
      </section>
    </>
  );
};