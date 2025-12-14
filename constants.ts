import { PageMeta, ServiceItem, BlogPost } from './types';

export const CUSTOMER_SERVICE_PHONE = '+1 (510)-370-1986';
export const DISPLAY_PHONE = '+1-510-370-1986';
export const SUPPORT_EMAIL = 'support@mcafee-support-usa.com';

export const APP_PAGES: { [key: string]: PageMeta } = {
  HOME: {
    name: 'Home',
    path: '/',
    titleTemplate: `McAfee Customer Service ${CUSTOMER_SERVICE_PHONE} | 24/7 Support for All Issues`,
    descriptionTemplate: `Need McAfee support? Call McAfee Customer Service at ${CUSTOMER_SERVICE_PHONE} for fast assistance with installation, activation, login issues, subscription renewal, and more. Our USA-based team is ready to help 24/7.`,
  },
  ABOUT: {
    name: 'About',
    path: '/about',
    titleTemplate: `About McAfee Customer Service ${CUSTOMER_SERVICE_PHONE} | Our Mission & Team`,
    descriptionTemplate: `Learn about McAfee Customer Service and our commitment to providing expert technical support. Our USA-based team is dedicated to helping you resolve any McAfee-related issue. Call us at ${CUSTOMER_SERVICE_PHONE}.`,
  },
  SERVICES: {
    name: 'Services',
    path: '/services',
    titleTemplate: `McAfee Support Services ${CUSTOMER_SERVICE_PHONE} | Installation, Activation, Renewal`,
    descriptionTemplate: `Explore our comprehensive McAfee support services, including installation help, activation troubleshooting, login recovery, subscription management, and more. Get expert assistance by calling ${CUSTOMER_SERVICE_PHONE}.`,
  },
  CONTACT: {
    name: 'Contact',
    path: '/contact',
    titleTemplate: `Contact McAfee Customer Service ${CUSTOMER_SERVICE_PHONE} | Get Help Now`,
    descriptionTemplate: `Reach out to McAfee Customer Service for immediate assistance. Use our contact form or call us directly at ${CUSTOMER_SERVICE_PHONE} for expert support with all your McAfee product issues.`,
  },
  BLOG: {
    name: 'Blog',
    path: '/blog',
    titleTemplate: `McAfee Support Blog ${CUSTOMER_SERVICE_PHONE} | Tips & Troubleshooting Guides`,
    descriptionTemplate: `Find helpful articles, tips, and troubleshooting guides on the McAfee Support Blog. Learn how to fix common issues, optimize your security, and get the most from your McAfee products. For direct help, call ${CUSTOMER_SERVICE_PHONE}.`,
  },
};

export const NAVIGATION_ITEMS: PageMeta[] = Object.values(APP_PAGES);

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/mcafee',
  twitter: 'https://twitter.com/mcafee',
  instagram: 'https://www.instagram.com/mcafee',
  linkedin: 'https://www.linkedin.com/company/mcafee',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    title: 'McAfee Installation Support',
    description: 'Having trouble installing your McAfee software? Our experts can guide you through the process, ensuring a smooth and successful setup on your device.',
    slug: 'mcafee-installation-support',
    keywords: ['McAfee installation help', 'install McAfee', 'McAfee setup problems', 'McAfee download issues', 'install antivirus'],
  },
  {
    title: 'McAfee Account Reactivation',
    description: 'Is your McAfee account deactivated or expired? We can help you reactivate your subscription and restore full protection, ensuring continuous security.',
    slug: 'mcafee-account-reactivation',
    keywords: ['McAfee account reactivation', 'reactivate McAfee', 'expired McAfee subscription', 'McAfee renewal help'],
  },
  {
    title: 'Login Issues and Password Recovery',
    description: 'Forgot your McAfee login credentials or unable to access your account? We provide quick solutions for password recovery and resolving all login difficulties.',
    slug: 'mcafee-login-issues-password-recovery',
    keywords: ['McAfee login issues', 'McAfee password reset', 'forgot McAfee password', 'cannot login McAfee', 'McAfee account access'],
  },
  {
    title: 'Subscription Renewal and Cancellations',
    description: 'Manage your McAfee subscription with ease. Get assistance with renewing your current plan, upgrading to a new one, or canceling your subscription if needed.',
    slug: 'mcafee-subscription-renewal-cancellations',
    keywords: ['McAfee subscription renewal', 'cancel McAfee subscription', 'McAfee auto-renewal', 'manage McAfee plan'],
  },
  {
    title: 'Credit Card Expiration Support',
    description: 'Update your payment information or resolve credit card expiration issues to prevent service interruptions. We ensure your McAfee protection remains active.',
    slug: 'mcafee-credit-card-expiration-support',
    keywords: ['McAfee credit card update', 'McAfee payment issues', 'credit card expired McAfee', 'update billing McAfee'],
  },
  {
    title: 'General Troubleshooting',
    description: 'Experiencing general issues with your McAfee product? Our comprehensive troubleshooting support covers a wide range of problems to get your software running perfectly.',
    slug: 'mcafee-general-troubleshooting',
    keywords: ['McAfee troubleshooting', 'fix McAfee problems', 'McAfee errors', 'general McAfee support'],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    title: 'How to Fix McAfee Installation Problems',
    slug: 'how-to-fix-mcafee-installation-problems',
    date: '2024-03-10',
    excerpt: 'Facing issues while installing McAfee? This guide will walk you through common problems and their solutions to ensure a smooth setup.',
    content: `
      <p>McAfee installation problems can be frustrating, but many can be resolved with simple steps. Here’s a comprehensive guide to troubleshoot and fix common installation issues:</p>
      <h2>1. Check System Requirements</h2>
      <p>Ensure your computer meets the minimum system requirements for your McAfee product. This includes operating system version, processor speed, and available RAM.</p>
      <h2>2. Remove Previous Antivirus Software</h2>
      <p>Conflicting security software is a common cause of installation failures. Make sure to <a href="#/services#mcafee-general-troubleshooting" class="text-blue-600 hover:underline">remove any old antivirus programs</a> completely before installing McAfee.</p>
      <h2>3. Download from Official Sources</h2>
      <p>Always download your McAfee installer from the official McAfee website or your account page to avoid corrupted files.</p>
      <h2>4. Disable Firewall Temporarily</h2>
      <p>Sometimes, your operating system’s firewall might block the installation. Temporarily disable it during the installation process and re-enable it afterward.</p>
      <h2>5. Run as Administrator</h2>
      <p>Right-click the installer file and select "Run as administrator" to ensure it has the necessary permissions.</p>
      <h2>6. Clear Browser Cache and Cookies</h2>
      <p>If you're downloading the installer via a web browser, clear your browser's cache and cookies. This can resolve issues related to corrupted downloads.</p>
      <h2>7. Contact Support</h2>
      <p>If you've tried all these steps and are still experiencing problems, don't hesitate to <a href="tel:${CUSTOMER_SERVICE_PHONE}" class="text-blue-600 hover:underline">call McAfee Customer Service at ${DISPLAY_PHONE}</a>. Our experts are ready to provide personalized <a href="#/services#mcafee-installation-support" class="text-blue-600 hover:underline">McAfee Installation Support</a>.</p>
    `,
    keywords: ['McAfee installation problems', 'McAfee installation help', 'install McAfee', 'McAfee setup problems', 'McAfee download issues', 'McAfee support USA'],
    imageUrl: 'https://picsum.photos/800/400?random=1',
    imageAlt: 'Person troubleshooting McAfee installation on a laptop',
    relatedServices: [
      APP_PAGES.SERVICES.path + '#mcafee-installation-support',
      APP_PAGES.SERVICES.path + '#mcafee-general-troubleshooting',
    ],
  },
  {
    title: 'How to Reactivate Your McAfee Account',
    slug: 'how-to-reactivate-your-mcafee-account',
    date: '2024-03-15',
    excerpt: 'Has your McAfee subscription expired? Learn the steps to easily reactivate your account and restore your digital protection.',
    content: `
      <p>Reactivating your McAfee account is crucial for maintaining your device's security. Here’s how you can do it:</p>
      <h2>1. Log In to Your McAfee Account</h2>
      <p>Go to the official McAfee website and log in to <a href="#/services#mcafee-login-issues-password-recovery" class="text-blue-600 hover:underline">your account</a> using your credentials. If you forgot your password, use the password recovery option.</p>
      <h2>2. Check Subscription Status</h2>
      <p>Once logged in, navigate to the 'My Account' or 'Subscriptions' section to view the status of your McAfee products.</p>
      <h2>3. Renew Your Subscription</h2>
      <p>If your subscription has expired, you will typically see an option to renew. Follow the on-screen instructions to complete the renewal process. Make sure your <a href="#/services#mcafee-credit-card-expiration-support" class="text-blue-600 hover:underline">payment information is up-to-date</a>.</p>
      <h2>4. Reinstall (if necessary)</h2>
      <p>In some cases, especially after a long period of expiration, you might need to reinstall the software. Visit the 'My Products' section to download the latest version.</p>
      <h2>5. Verify Activation</h2>
      <p>After renewal and potential reinstallation, open your McAfee software and verify that it shows an active subscription status.</p>
      <h2>6. Get Expert Help</h2>
      <p>If you encounter any difficulties during reactivation, our team is here to help. <a href="tel:${CUSTOMER_SERVICE_PHONE}" class="text-blue-600 hover:underline">Call McAfee Customer Service at ${DISPLAY_PHONE}</a> for dedicated <a href="#/services#mcafee-account-reactivation" class="text-blue-600 hover:underline">McAfee Account Reactivation</a> assistance.</p>
    `,
    keywords: ['McAfee account reactivation', 'reactivate McAfee', 'expired McAfee subscription', 'McAfee renewal help', 'McAfee support USA', 'call McAfee support'],
    imageUrl: 'https://picsum.photos/800/400?random=2',
    imageAlt: 'Person reactivating McAfee subscription on a tablet',
    relatedServices: [
      APP_PAGES.SERVICES.path + '#mcafee-account-reactivation',
      APP_PAGES.SERVICES.path + '#mcafee-login-issues-password-recovery',
      APP_PAGES.SERVICES.path + '#mcafee-subscription-renewal-cancellations',
    ],
  },
  {
    title: 'Troubleshooting Common McAfee Login Issues',
    slug: 'troubleshooting-common-mcafee-login-issues',
    date: '2024-03-20',
    excerpt: 'Struggling to log in to your McAfee account? This article covers the most common login problems and how to quickly resolve them.',
    content: `
      <p>Accessing your McAfee account is essential for managing your security. If you're facing login issues, here are some common troubleshooting steps:</p>
      <h2>1. Verify Your Credentials</h2>
      <p>Double-check your email address and password. Typos are a frequent cause of login failures. Remember that passwords are case-sensitive.</p>
      <h2>2. Use Password Recovery</h2>
      <p>If you've forgotten your password, use the "Forgot Password" link on the McAfee login page. You'll typically receive an email with instructions to reset it. For detailed guidance, see our <a href="#/services#mcafee-login-issues-password-recovery" class="text-blue-600 hover:underline">Login Issues and Password Recovery service</a>.</p>
      <h2>3. Check Internet Connection</h2>
      <p>Ensure you have a stable internet connection. Intermittent connectivity can prevent successful login.</p>
      <h2>4. Clear Browser Data</h2>
      <p>Browser cache and cookies can sometimes interfere with login processes. Try clearing your browser's history, cache, and cookies, or attempt to log in using an incognito/private window.</p>
      <h2>5. Browser Compatibility</h2>
      <p>Ensure you are using a supported web browser (e.g., Chrome, Firefox, Edge, Safari) and that it is up to date.</p>
      <h2>6. Account Lockout</h2>
      <p>Too many failed login attempts can temporarily lock your account. Wait for a few minutes and try again, or use the password reset option.</p>
      <h2>7. Contact McAfee Support USA</h2>
      <p>If you're still locked out, our dedicated team can help. <a href="tel:${CUSTOMER_SERVICE_PHONE}" class="text-blue-600 hover:underline">Call McAfee Customer Service at ${DISPLAY_PHONE}</a> for immediate assistance with your <a href="#/services#mcafee-login-issues-password-recovery" class="text-blue-600 hover:underline">McAfee login issues</a>.</p>
    `,
    keywords: ['McAfee login issues', 'McAfee password reset', 'forgot McAfee password', 'cannot login McAfee', 'McAfee account access', 'McAfee support USA', 'call McAfee support'],
    imageUrl: 'https://picsum.photos/800/400?random=3',
    imageAlt: 'Person logging into McAfee account on a desktop computer',
    relatedServices: [
      APP_PAGES.SERVICES.path + '#mcafee-login-issues-password-recovery',
      APP_PAGES.SERVICES.path + '#mcafee-general-troubleshooting',
    ],
  },
];