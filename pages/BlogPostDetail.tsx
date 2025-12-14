import React, { useEffect, useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { BLOG_POSTS, APP_PAGES, CUSTOMER_SERVICE_PHONE, DISPLAY_PHONE, SERVICES_DATA } from '../constants';
import { BlogPost } from '../types';
import { SEO } from '../components/SEO';

export const BlogPostDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | undefined>(undefined);

  useEffect(() => {
    const foundPost = BLOG_POSTS.find((p) => p.slug === slug);
    setPost(foundPost);
  }, [slug]);

  if (!post) {
    return (
      <section className="py-20 text-center container mx-auto px-4">
        <SEO
          title={`Blog Post Not Found | McAfee Customer Service ${DISPLAY_PHONE}`}
          description="The McAfee support blog post you are looking for could not be found."
        />
        <h1 className="text-4xl font-bold text-blue-800 mb-4">Blog Post Not Found</h1>
        <p className="text-lg text-gray-700 mb-8">
          The article you are looking for does not exist or has been moved.
        </p>
        <NavLink
          to={APP_PAGES.BLOG.path}
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-lg"
        >
          Return to Blog
        </NavLink>
      </section>
    );
  }

  const blogPostTitle = `${post.title} | McAfee Customer Service ${DISPLAY_PHONE}`;
  const blogPostDescription = `${post.excerpt} For more help, call McAfee Support at ${DISPLAY_PHONE}. Keywords: ${post.keywords.join(', ')}.`;

  return (
    <>
      <SEO
        title={blogPostTitle}
        description={blogPostDescription}
      />

      <article className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Header */}
          <header className="mb-10 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4 leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-gray-600">
              Published on:{' '}
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </p>
            <p className="text-md text-gray-500 mt-2">Keywords: {post.keywords.join(', ')}</p>
          </header>

          {/* Featured Image */}
          {post.imageUrl && (
            <div className="mb-10">
              <img
                src={post.imageUrl}
                alt={post.imageAlt}
                className="w-full h-auto rounded-lg shadow-lg object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Content */}
          <div
            className="prose prose-lg max-w-none text-gray-800 leading-relaxed
                       prose-h1:text-blue-800 prose-h2:text-blue-700 prose-h3:text-blue-600
                       prose-h1:font-extrabold prose-h2:font-bold prose-h3:font-semibold
                       prose-a:text-blue-600 prose-a:hover:text-blue-800 prose-a:underline"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Related Services */}
          {post.relatedServices && post.relatedServices.length > 0 && (
            <aside className="mt-12 p-8 bg-blue-50 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-blue-800 mb-6">Related Services</h3>
              <ul className="space-y-4">
                {post.relatedServices.map((servicePath) => {
                  const serviceSlug = servicePath.split('#').pop();
                  const service = SERVICES_DATA.find(s => s.slug === serviceSlug);
                  if (service) {
                    return (
                      <li key={service.slug}>
                        <NavLink
                          to={servicePath}
                          className="text-lg text-blue-700 hover:text-blue-900 font-medium transition-colors duration-200 inline-flex items-center"
                          aria-label={`View our service for ${service.title}`}
                        >
                          <svg className="mr-2 w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path></svg>
                          {service.title}
                        </NavLink>
                      </li>
                    );
                  }
                  return null;
                })}
              </ul>
            </aside>
          )}

          {/* CTA at the end of the post */}
          <div className="mt-12 text-center p-8 bg-blue-800 text-white rounded-lg shadow-lg">
            <h3 className="text-3xl font-bold mb-4">Still Need Help?</h3>
            <p className="text-xl mb-6">
              If this article didn't fully resolve your issue, our experts are ready to assist.
            </p>
            <a
              href={`tel:${CUSTOMER_SERVICE_PHONE}`}
              className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 text-xl"
              aria-label={`Call McAfee Customer Service at ${DISPLAY_PHONE} for more help`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call Now: {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </article>
    </>
  );
};