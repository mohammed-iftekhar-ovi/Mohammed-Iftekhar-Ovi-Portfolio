import React, { useState, useEffect } from 'react';

const O_SVG: React.FC = () => (
    <svg viewBox="0 0 120 120" className="w-24 h-24 md:w-32 md:h-32 -mt-4 -ml-2 filter drop-shadow-[0_0_10px_rgba(0,170,255,0.8)]">
        <circle 
            cx="60" cy="60" r="50" 
            stroke="#00aaff" 
            strokeWidth="8" 
            fill="none"
            strokeDasharray="314"
            className="animate-draw-circle"
        />
    </svg>
);

const I_Spark: React.FC = () => (
    <div className="relative w-12 h-24 md:h-32 flex items-center justify-center">
        <div className="absolute w-2 h-full bg-cyan-300 rounded-full animate-spark-up shadow-[0_0_15px_5px_rgba(0,170,255,0.7)]"></div>
    </div>
);


const AnimatedName: React.FC = () => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        const timers = [
            setTimeout(() => setStep(1), 500),   // Iftekhar
            setTimeout(() => setStep(2), 1500),  // O
            setTimeout(() => setStep(3), 2600),  // V
            setTimeout(() => setStep(4), 3400),  // I
        ];

        return () => timers.forEach(clearTimeout);
    }, []);

    const getOpacity = (targetStep: number) => step >= targetStep ? 'opacity-100' : 'opacity-0';

    return (
        <div className="flex flex-col md:flex-row items-center justify-center text-center font-orbitron">
            <h1 className={`text-6xl md:text-8xl font-black tracking-wider transition-opacity duration-1000 ${getOpacity(1)}`}>
                Iftekhar
            </h1>
            <div className="flex items-center justify-center ml-0 md:ml-4 mt-4 md:mt-0">
                <div className={`transition-opacity duration-300 ${getOpacity(2)}`}>
                    {step >= 2 && <O_SVG />}
                </div>
                <div className={`transition-opacity duration-300 ${getOpacity(3)} -ml-4`}>
                     {step >= 3 && <span className="text-8xl md:text-9xl font-black text-cyan-400 animate-fade-in" style={{ textShadow: '0 0 10px rgba(0,170,255,0.8)' }}>V</span>}
                </div>
                <div className={`transition-opacity duration-300 ${getOpacity(4)} -ml-2`}>
                    {step >= 4 && <I_Spark />}
                </div>
            </div>
        </div>
    );
};

export default AnimatedName;