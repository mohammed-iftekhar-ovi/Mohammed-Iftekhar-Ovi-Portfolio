import React, { useState, useEffect, useRef } from 'react';
import { TargetIcon } from './icons/TargetIcon';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { DollarSignIcon } from './icons/DollarSignIcon';

const useCountUp = (end: number, duration: number = 2000) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    let frame = 0;
                    const counter = setInterval(() => {
                        frame++;
                        const progress = Math.pow(frame / totalFrames, 3); // Ease-out cubic
                        setCount(Math.round(end * progress));

                        if (frame === totalFrames) {
                            clearInterval(counter);
                        }
                    }, frameRate);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, [end, totalFrames, frameRate]);

    return { count, ref };
};

const StatCard: React.FC<{ 
    icon: React.ReactNode; 
    endValue: number; 
    label: string; 
    description: string;
    prefix?: string;
    suffix?: string;
}> = ({ icon, endValue, label, description, prefix = '', suffix = '' }) => {
    const { count, ref } = useCountUp(endValue);

    return (
        <div className="group relative p-8 bg-slate-100/5 dark:bg-slate-900/50 border border-slate-300/10 dark:border-sky-500/10 rounded-lg overflow-hidden transition-all duration-300 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-sky-500/10 hover:-translate-y-2 text-center">
            <div className="mb-6 w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-sky-500/10 text-sky-400 transition-colors duration-300 group-hover:bg-sky-500/20">
                {icon}
            </div>
            <div className="text-5xl md:text-6xl font-black font-orbitron text-slate-800 dark:text-white hero-glow mb-4">
                {prefix}<span ref={ref}>{count}</span>{suffix}
            </div>
            <h3 className="text-xl font-bold font-orbitron mb-2 text-slate-700 dark:text-slate-200">{label}</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{description}</p>
        </div>
    );
};

const BusinessGrowthSection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-8 lg:px-16 bg-white dark:bg-slate-950/40">
        <div className="container mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
                 <h2 className="text-4xl md:text-5xl font-black font-orbitron text-slate-900 dark:text-white hero-glow">
                    Architecting Your Success
                </h2>
                <p className="mt-6 text-lg text-slate-700 dark:text-slate-300">
                    I build digital experiences that don't just look good—they perform, convert, and drive measurable growth.
                </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <StatCard 
                    icon={<TargetIcon />} 
                    endValue={300} 
                    label="Lead Generation"
                    description="Multiplying qualified leads through strategic, data-informed campaigns."
                    suffix="+"
                />
                <StatCard 
                    icon={<TrendingUpIcon />} 
                    endValue={85} 
                    label="Conversion Rate Lift"
                    description="Optimizing user journeys to turn clicks into committed customers."
                    suffix="%"
                />
                <StatCard 
                    icon={<DollarSignIcon />}
                    endValue={150}
                    label="Revenue Growth"
                    description="Engineering e-commerce and marketing funnels that directly boost your bottom line."
                    prefix="$"
                    suffix="K+"
                />
            </div>
        </div>
    </section>
  );
};

export default BusinessGrowthSection;