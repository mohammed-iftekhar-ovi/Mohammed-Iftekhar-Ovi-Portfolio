import React, { useState, useEffect, useRef } from 'react';
import FuturisticButton from './FuturisticButton';

const SKILLS = [
  { name: 'Digital Marketing', description: 'Driving growth and brand visibility through data-driven, strategic marketing campaigns.', color: 'text-pink-400', colorHex: '#f472b6' },
  { name: 'UI/UX Design', description: 'Crafting intuitive, engaging, and beautiful user experiences that users love.', color: 'text-cyan-400', colorHex: '#22d3ee' },
  { name: 'Graphic Design', description: 'Creating visually stunning brand identities, logos, and marketing materials.', color: 'text-amber-400', colorHex: '#facc15' },
  { name: 'Content Design', description: 'Developing compelling narratives and content that resonates with audiences.', color: 'text-emerald-400', colorHex: '#34d399' },
  { name: 'WordPress Development', description: 'Building custom, scalable, and high-performance websites on the world\'s most popular CMS.', color: 'text-sky-400', colorHex: '#38bdf8' },
  { name: 'Shopify Development', description: 'Creating powerful e-commerce solutions and custom themes to boost online sales.', color: 'text-green-400', colorHex: '#4ade80' },
];

const RADIUS_OFFSETS = [1.0, 0.92, 1.08, 0.95, 1.05, 0.88]; // For a more organic, less rigid circle

const getSkillAngle = (index: number): number => {
    // Distribute skills evenly in a circle. Start from the top (-PI/2).
    const angleOffset = -Math.PI / 2;
    return angleOffset + (index / SKILLS.length) * (2 * Math.PI);
};


const HeroSection: React.FC = () => {
    const [hoveredSkill, setHoveredSkill] = useState<typeof SKILLS[0]>(SKILLS[5]); // Default to Shopify
    const heroRef = useRef<HTMLDivElement>(null);
    const orbContainerRef = useRef<HTMLDivElement>(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [orbRadius, setOrbRadius] = useState(150);
    const [lineRotation, setLineRotation] = useState(0);
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const [time, setTime] = useState(0);
    const name = "Iftekhar Ovi";

    // Effect for the floating animation
    useEffect(() => {
        let animationFrameId: number;
        const animate = (timestamp: number) => {
            setTime(timestamp * 0.0005); // Control animation speed
            animationFrameId = requestAnimationFrame(animate);
        };
        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            if (heroRef.current && orbContainerRef.current) {
                const { clientX, clientY } = event;
                const { innerWidth, innerHeight } = window;
                const x = (clientX / innerWidth - 0.5) * 2;
                const y = (clientY / innerHeight - 0.5) * 2;
                setMousePos({ x, y });

                // Line rotation logic
                const rect = orbContainerRef.current.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                
                const mouseAngle = Math.atan2(clientY - centerY, clientX - centerX);
                setLineRotation(mouseAngle);
                
                // Skill highlighting logic - always find the closest skill
                let closestSkill: (typeof SKILLS[0]) = SKILLS[0];
                let minAngleDiff = Infinity;

                SKILLS.forEach((skill, index) => {
                    const skillAngle = getSkillAngle(index);
                    let diff = Math.abs(mouseAngle - skillAngle);
                    // Handle angle wrapping (e.g., difference between 359deg and 1deg is 2deg)
                    if (diff > Math.PI) {
                        diff = 2 * Math.PI - diff;
                    }
                    
                    if (diff < minAngleDiff) {
                        minAngleDiff = diff;
                        closestSkill = skill;
                    }
                });

                setHoveredSkill(closestSkill);
            }
        };
        
        const handleResize = () => {
            if (orbContainerRef.current) {
                const width = orbContainerRef.current.offsetWidth;
                const height = orbContainerRef.current.offsetHeight;
                setContainerSize({ width, height });

                // Dynamically calculate radius based on screen size for better spacing
                let scaleFactor;
                if (window.innerWidth >= 1024) { // Desktop
                    scaleFactor = 0.38; 
                } else if (window.innerWidth >= 768) { // Tablet
                    scaleFactor = 0.42;
                } else { // Mobile
                    scaleFactor = 0.45; 
                }
                
                const newRadius = Math.min(width, height) * scaleFactor;
                
                setOrbRadius(newRadius);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);
        handleResize(); // Initial call

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const parallaxStyle = {
        transform: `translateX(${mousePos.x * -15}px) translateY(${mousePos.y * -15}px)`,
        transition: 'transform 0.1s linear'
    };
    
    const getSkillPosition = (index: number) => {
        const angle = getSkillAngle(index);
        const floatOffset = Math.sin(time + index * (Math.PI / 3)) * 2.5;
        const dynamicRadius = orbRadius * RADIUS_OFFSETS[index];
        const x = dynamicRadius * Math.cos(angle);
        const y = dynamicRadius * Math.sin(angle) + floatOffset;
        return { x, y };
    };

    const isDesktop = orbRadius > 200;

    const centerX = containerSize.width / 2;
    const centerY = containerSize.height / 2;

    return (
        <section ref={heroRef} className="relative flex flex-col items-center justify-center min-h-screen px-4 sm:px-8 lg:px-16 pt-28 lg:pt-24 pb-16 overflow-hidden">
            <div className="background-grid"></div>

            {/* Main content wrapper for columns */}
            <div className="flex w-full flex-grow flex-col lg:flex-row items-center justify-center lg:justify-between">
                {/* Left Column: Info */}
                <div className="z-10 text-center lg:text-left flex flex-col items-center lg:items-start lg:w-1/2">
                    {/* Text content group */}
                    <div className="w-full flex flex-col items-center lg:items-start">
                        <div className="hero-glow">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-wider flex justify-center lg:justify-start flex-wrap">
                                {name.split('').map((char, index) => (
                                    <span
                                        key={index}
                                        className="animate-char-reveal"
                                        style={{ animationDelay: `${500 + index * 50}ms` }}
                                    >
                                        {char === ' ' ? '\u00A0' : char}
                                    </span>
                                ))}
                            </h1>
                            <p className="mt-6 text-xl md:text-2xl text-sky-500 dark:text-sky-400 tracking-wider animate-fade-in-up" style={{ animationDelay: '1.3s' }}>
                                Architect of Digital Experiences
                            </p>
                        </div>
                        
                        {/* Skill Description */}
                        <div className="mt-10 h-20 md:h-24 w-full max-w-lg flex items-center justify-center lg:justify-start">
                            <p className="text-slate-700 dark:text-slate-300 md:text-lg lg:text-xl transition-all duration-300 text-center lg:text-left">
                                {hoveredSkill.description}
                            </p>
                        </div>

                         {/* Buttons */}
                        <div className="hidden md:flex z-20 mt-10 w-full max-w-lg justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '1.5s' }}>
                            <div className="flex flex-col sm:flex-row gap-6 items-center">
                                <FuturisticButton className="w-full sm:w-auto" variant="primary">Book a Call</FuturisticButton>
                                <FuturisticButton className="w-full sm:w-auto" variant="secondary">See My Work</FuturisticButton>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Right Column: Interactive Orb System */}
                <div ref={orbContainerRef} className="relative w-full h-[60vh] max-w-sm sm:max-w-md md:max-w-lg lg:max-w-none lg:w-1/2 lg:h-[75vh] flex items-center justify-center mt-12 lg:mt-0" style={parallaxStyle}>
                    {/* Central Orb */}
                    <div className="absolute w-28 h-28 md:w-36 md:h-36 bg-white dark:bg-slate-900 border-2 border-sky-500/50 rounded-full flex items-center justify-center animate-pulse-glow">
                        <div className="w-4 h-4 md:w-5 md:h-5 bg-sky-400 rounded-full shadow-[0_0_1rem_0.2rem] shadow-sky-400"></div>
                    </div>

                    {/* Rotating Connector Line */}
                    <svg className="absolute w-full h-full top-0 left-0 overflow-visible" style={{ transform: 'translateZ(0)' }}>
                        <line
                            x1={centerX}
                            y1={centerY}
                            x2={centerX + orbRadius * Math.cos(lineRotation)}
                            y2={centerY + orbRadius * Math.sin(lineRotation)}
                            className="transition-all duration-300"
                            strokeWidth="1"
                            style={{ 
                                stroke: hoveredSkill.colorHex,
                                filter: `drop-shadow(0 0 4px ${hoveredSkill.colorHex})` 
                            }}
                        />
                    </svg>

                    {/* Skill Orbs */}
                    {SKILLS.map((skill, index) => {
                        const { x, y } = getSkillPosition(index);
                        const isHovered = hoveredSkill.name === skill.name;
                        return (
                            <div
                                key={skill.name}
                                className="absolute w-24 h-24 md:w-32 md:h-32 flex items-center justify-center transition-all duration-300"
                                style={{
                                    transform: `translate(${x}px, ${y}px) scale(${isHovered ? 1.2 : 1})`,
                                    opacity: isHovered ? 1 : 0.8,
                                }}
                            >
                                <div className="absolute w-6 h-6 md:w-8 md:h-8 bg-slate-200 dark:bg-slate-800 border border-slate-400 dark:border-slate-600 rounded-full cursor-pointer transition-all duration-300" style={{ borderColor: isHovered ? skill.colorHex : undefined, boxShadow: isHovered ? `0 0 1rem 0 ${skill.colorHex}` : 'none' }}></div>
                                <p className={`absolute text-xs md:text-sm text-center transition-all duration-300 pointer-events-none ${isHovered ? skill.color : 'text-slate-500 dark:text-slate-400'}`} style={{ transform: `translateY(${isHovered ? (isDesktop ? '3rem' : '2.2rem') : (isDesktop ? '2.5rem' : '1.8rem')})`}}>
                                    {skill.name}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;