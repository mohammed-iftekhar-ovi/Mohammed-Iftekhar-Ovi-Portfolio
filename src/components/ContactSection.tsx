import React from 'react';
import FuturisticButton from './FuturisticButton';
import { MailIcon } from './icons/MailIcon';
import { LinkedinIcon } from './icons/LinkedinIcon';
import { GithubIcon } from './icons/GithubIcon';

const SocialLink: React.FC<{ href: string, icon: React.ReactNode, label: string }> = ({ href, icon, label }) => (
    <a 
        href={href} 
        target="_blank" 
        rel="noopener noreferrer" 
        aria-label={label}
        className="p-3 bg-slate-100/5 dark:bg-slate-900/50 border border-slate-300/10 dark:border-sky-500/10 rounded-full transition-all duration-300 text-slate-500 dark:text-slate-400 hover:text-sky-400 hover:border-sky-400/50 hover:shadow-lg hover:shadow-sky-500/10"
    >
        {icon}
    </a>
);

const ContactSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-8 lg:px-16 text-center">
        <div className="container mx-auto">
            <h2 className="text-4xl md:text-5xl font-black font-orbitron text-slate-900 dark:text-white hero-glow">
                Let's Build Together
            </h2>
            <p className="mt-6 text-lg max-w-2xl mx-auto text-slate-700 dark:text-slate-300">
                Have a project in mind or just want to discuss the future of digital experiences? I'm always open to connecting with like-minded people.
            </p>
            <div className="mt-12">
                <FuturisticButton variant="primary" size="default">
                    Book a Call
                </FuturisticButton>
            </div>
            <div className="mt-16 flex justify-center items-center gap-6">
                <SocialLink href="mailto:contact@iftekharovi.com" icon={<MailIcon />} label="Email" />
                <SocialLink href="https://www.linkedin.com/in/iftekhar-ovi" icon={<LinkedinIcon />} label="LinkedIn" />
                <SocialLink href="https://github.com/iftekhar-ovi" icon={<GithubIcon />} label="GitHub" />
            </div>
        </div>
    </section>
  );
};

export default ContactSection;