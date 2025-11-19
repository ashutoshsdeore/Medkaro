
import Hero from '../contact/hero';
import Footer from '../components/Footer';
import ContactSection from './ContactSection';
import VisitStudio from './VisitStudio';

export default function Page() {
  return (
    <main>
    <Hero />
       <ContactSection/>
       <VisitStudio/>
    <Footer />
    </main>
  );
}
