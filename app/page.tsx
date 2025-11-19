import AboutPreview from "./components/AboutPreview";
import CommonQuestions from "./components/CommonQuestions";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HeroVariant from "./components/HeroVariant";
import MeetInstructors from "./components/MeetInstructors";
import Testimonials from "./components/Testimonials";

export default function Page() {
  return (
    <main>
      <Hero />
      <Features />
      <AboutPreview  />
      <HeroVariant />
      <MeetInstructors/>
      <CommonQuestions />
      <Testimonials />
      <Footer />
      
    </main>
  );
}
