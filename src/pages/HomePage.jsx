import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import FocusSectorsSection from '../components/FocusSectorsSection';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import Navbar from '../components/Navbar';
import QuoteBanner from '../components/QuoteBanner';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <FocusSectorsSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <QuoteBanner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;
