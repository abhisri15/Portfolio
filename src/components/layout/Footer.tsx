import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-16 py-6 bg-white/60 dark:bg-dark-100/60 backdrop-blur-sm border-t border-gray-200/40 dark:border-gray-700/40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Terminal prompt */}
          <div className="font-mono text-xs text-gray-400 dark:text-gray-500 flex items-center gap-2">
            <span className="text-accent-500 select-none">$</span>
            <span>echo <span className="text-green-500 dark:text-green-400">"© {year} Abhikalp Srivastava"</span></span>
            <span className="animate-pulse">|</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 text-xs font-mono text-gray-400 dark:text-gray-500">
            {[
              { icon: Github,   href: 'https://github.com/abhisri15',                                label: 'GitHub'   },
              { icon: Linkedin, href: 'https://www.linkedin.com/in/abhikalp-srivastava-00ab4122a/', label: 'LinkedIn' },
              { icon: Mail,     href: 'mailto:abhikalp15092003@gmail.com',                          label: 'Email'    },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center gap-1 hover:text-accent-500 transition-colors duration-200"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </a>
            ))}
          </div>

          {/* Built with */}
          <p className="font-mono text-[10px] text-gray-300 dark:text-gray-600 select-none">
            built_with(React, TS, Tailwind)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
