<<<<<<< HEAD
=======
import { useScrollReveal } from '@/hooks/useScrollReveal';
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Products from '@/components/Products';
import WhyChooseUs from '@/components/WhyChooseUs';
<<<<<<< HEAD
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream-100">
=======
import CallToAction from '@/components/CallToAction';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';

export default function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-cream-50">
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <WhyChooseUs />
<<<<<<< HEAD
        <Contact />
      </main>
      <Footer />
=======
        <CallToAction />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
>>>>>>> 84cdf2df75ff09f1541625594e43f040084922b1
    </div>
  );
}
