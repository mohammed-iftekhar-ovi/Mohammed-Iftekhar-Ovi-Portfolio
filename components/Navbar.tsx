import React, { useState } from 'react';
import FuturisticButton from './FuturisticButton';
import FaceIcon from './FaceIcon';
import ThemeSwitcher from './ThemeSwitcher';

interface NavbarProps {
    scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navClasses = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        scrolled || isMobileMenuOpen ? 'bg-white/80 dark:bg-slate-950/90 shadow-lg shadow-sky-500/10 backdrop-blur-sm' : 'bg-transparent'
    }`;

    return (
        <nav className={navClasses}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative flex items-center justify-between h-20">
                    {/* Logo / Brand Name (Left) */}
                    <div className="flex-shrink-0">
                        <a href="#" className="flex items-center gap-3">
                            <FaceIcon />
                            <span className={`text-xl font-bold font-orbitron text-slate-800 dark:text-white hero-glow transition-all duration-300 ease-in-out ${scrolled ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 pointer-events-none'}`}>
                                Iftekhar Ovi
                            </span>
                        </a>
                    </div>

                    {/* Desktop Navigation (Center) */}
                    <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="flex items-center gap-8">
                            <a href="#" className="text-lg text-slate-600 dark:text-slate-300 hover:text-sky-400 transition-colors duration-300">Services</a>
                            <a href="#" className="text-lg text-slate-600 dark:text-slate-300 hover:text-sky-400 transition-colors duration-300">Portfolio</a>
                            <a href="#" className="text-lg text-slate-600 dark:text-slate-300 hover:text-sky-400 transition-colors duration-300">Contact</a>
                        </div>
                    </div>
                    
                    {/* Actions (Right) */}
                    <div className="hidden md:flex items-center gap-4">
                        <ThemeSwitcher />
                        <FuturisticButton variant="secondary" size="small">Client Hub</FuturisticButton>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <ThemeSwitcher />
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-slate-800 dark:text-white focus:outline-none"
                            aria-label="Toggle mobile menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Dropdown Menu */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 border-t border-slate-300/50 dark:border-slate-700/50">
                    <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800">Services</a>
                    <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800">Portfolio</a>
                    <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800">Contact</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;