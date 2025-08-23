import React from 'react';
import HeroSection from './components/HeroSection';
import Layout from './components/Layout';
import BusinessGrowthSection from './components/BusinessGrowthSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="text-slate-900 dark:text-white min-h-screen pb-24 md:pb-0">
        <HeroSection />
        <BusinessGrowthSection />
        <ContactSection />
      </div>
    </Layout>
  );
};

export default App;