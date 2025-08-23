import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import BottomNavBar from './BottomNavBar';
import ChatWidget from './ChatWidget';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <>
      <Navbar scrolled={scrolled} />
      <main>{children}</main>
      <BottomNavBar />
      <ChatWidget />
    </>
  );
};

export default Layout;