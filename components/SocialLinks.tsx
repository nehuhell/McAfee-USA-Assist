import React from 'react';
import { SOCIAL_LINKS } from '../constants';

export const SocialLinks: React.FC = () => {
  return (
    <div className="flex space-x-4">
      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Facebook"
        className="text-blue-200 hover:text-white transition-colors duration-200"
      >
        <img src="https://picsum.photos/30/30?random=11" alt="Facebook icon" className="h-6 w-6 rounded-full" />
      </a>
      <a
        href={SOCIAL_LINKS.twitter}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Twitter"
        className="text-blue-200 hover:text-white transition-colors duration-200"
      >
        <img src="https://picsum.photos/30/30?random=12" alt="Twitter icon" className="h-6 w-6 rounded-full" />
      </a>
      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="text-blue-200 hover:text-white transition-colors duration-200"
      >
        <img src="https://picsum.photos/30/30?random=13" alt="Instagram icon" className="h-6 w-6 rounded-full" />
      </a>
      <a
        href={SOCIAL_LINKS.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on LinkedIn"
        className="text-blue-200 hover:text-white transition-colors duration-200"
      >
        <img src="https://picsum.photos/30/30?random=14" alt="LinkedIn icon" className="h-6 w-6 rounded-full" />
      </a>
    </div>
  );
};