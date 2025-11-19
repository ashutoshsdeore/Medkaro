
import Hero from '../testimonials/hero';
import Footer from '../components/Footer';
import Testimonials from '../testimonials/Testimonials';
import CallToActionAndShare from './CallToActionAndShare';
export default function Page() {
  return (
    <main>
    <Hero />
        <Testimonials/>
        <CallToActionAndShare/>
    <Footer />
    </main>
  );
}
