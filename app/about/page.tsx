
import Hero from '../about/Hero';
import Aboutstory from '../about/Aboutstory';
import MissionValues from '../about/MissionValues';
import Footer from '../components/Footer';
import ApproachStats from '../about/ApproachStats';
export default function Page() {
  return (
    <main>
      <Hero />
        <Aboutstory/>
      <MissionValues/>
      <ApproachStats/>
      <Footer />
    </main>
  );
}
