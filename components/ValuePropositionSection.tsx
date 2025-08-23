import React from 'react';
import { GrowthIcon, DesignIcon, EcommIcon } from './icons';

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
    return (
        <div className="group relative p-8 bg-slate-100/5 dark:bg-slate-900/50 border border-slate-300/10 dark:border-sky-500/10 rounded-lg overflow-hidden transition-all duration-300 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-sky-500/10 hover:-translate-y-2">
            <div className="mb-6 w-12 h-12 flex items-center justify-center rounded-lg bg-sky-500/10 text-sky-400 transition-colors duration-300 group-hover:bg-sky-500/20">
                {icon}
            </div>
            <h3 className="text-2xl font-bold font-orbitron mb-4 text-slate-800 dark:text-white">{title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{children}</p>
        </div>
    );
};

const ValuePropositionSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-8 lg:px-16 bg-white dark:bg-slate-950/40">
        <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="text-4xl md:text-5xl font-black font-orbitron text-slate-900 dark:text-white hero-glow">
                    Your Vision, Amplified for Profit
                </h2>
                <p className="mt-6 text-lg text-slate-500 dark:text-slate-400">
                    I don't just create digital assets; I build strategic tools that drive tangible results and accelerate your business growth.
                </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <ValueCard icon={<GrowthIcon />} title="Strategic Growth">
                    My data-driven marketing strategies are designed to attract, engage, and convert your target audience, measurably boosting your revenue and market presence.
                </ValueCard>
                <ValueCard icon={<DesignIcon />} title="Conversion-Focused Design">
                    A beautiful design is good, but a design that converts is better. I craft intuitive user experiences that guide visitors seamlessly from interest to action, maximizing your conversion rates.
                </ValueCard>
                <ValueCard icon={<EcommIcon />} title="Powerful E-commerce">
                    Unlock your online sales potential with robust, scalable e-commerce platforms. I build flawless shopping experiences that drive sales and foster customer loyalty.
                </ValueCard>
            </div>
        </div>
    </section>
  );
};

export default ValuePropositionSection;