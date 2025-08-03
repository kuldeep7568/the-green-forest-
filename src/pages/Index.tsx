import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import HowItWorks from '@/components/HowItWorks';
import Projects from '@/components/Projects';
import InvestorPortal from '@/components/InvestorPortal';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <HowItWorks />
      <Projects />
      <InvestorPortal />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
