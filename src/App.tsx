import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandIntroduction from './components/BrandIntroduction';
import TransformationShowcase from './components/TransformationShowcase';
import ProjectionVideo from './components/ProjectionVideo';
import ServiceSection from './components/ServiceSection';
import ProcessTimeline from './components/ProcessTimeline';
import TechnicalApproach from './components/TechnicalApproach';
import AboutSection from './components/AboutSection';
import ConceptGallery from './components/ConceptGallery';
import ComparisonSection from './components/ComparisonSection';
import FAQ from './components/FAQ';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <BrandIntroduction />
        <TransformationShowcase />
        <ProjectionVideo />
        <ServiceSection />
        <ProcessTimeline />
        <TechnicalApproach />
        <AboutSection />
        <ConceptGallery />
        <ComparisonSection />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
