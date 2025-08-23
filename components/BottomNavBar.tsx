import React from 'react';
import FuturisticButton from './FuturisticButton';

const BottomNavBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-slate-950/90 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] dark:shadow-[0_-2px_10px_rgba(14,165,233,0.1)] backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-around items-center gap-4">
          <FuturisticButton className="w-full" variant="primary" size="small">
            Book a Call
          </FuturisticButton>
          <FuturisticButton className="w-full" variant="secondary" size="small">
            Client Hub
          </FuturisticButton>
        </div>
      </div>
    </div>
  );
};

export default BottomNavBar;