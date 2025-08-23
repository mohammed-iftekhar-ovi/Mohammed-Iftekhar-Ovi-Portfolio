import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const FaceIcon: React.FC = () => {
  const { theme } = useTheme();

  // URLs for the different theme icons
  const darkIconSrc = "https://i.imgur.com/fTKJhgJ.png";
  const lightIconSrc = "https://i.imgur.com/GU5Wr0i.png";

  return (
    <img 
        src={theme === 'dark' ? darkIconSrc : lightIconSrc}
        alt="Iftekhar Ovi Logo"
        className="w-12 h-12 transition-all duration-300 ease-in-out"
    />
  );
};

export default FaceIcon;