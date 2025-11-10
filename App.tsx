import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Problem from './components/Problem';
import SolutionPreview from './components/SolutionPreview';
import Benefits from './components/Benefits';
import ContactForm from './components/ContactForm';
import SEO from './components/SEO';

const App: React.FC = () => {
  return (
    <Layout>
      <SEO 
        title="Dashboard Sectorial - Benchmark Your Performance | Foresight"
        description="Instantly visualize key industry averages and compare your company’s performance without reading endless reports. Join early access today."
        canonical="https://foresight.com/dashboard-sectorial"
      />
      <main>
        <Hero />
        <Problem />
        <SolutionPreview />
        <Benefits />
        <ContactForm />
      </main>
    </Layout>
  );
};

export default App;