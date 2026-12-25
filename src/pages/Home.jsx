import Navbar from "../components/common/Navbar";
import HeroSection from "../components/hero/HeroSection";
import About from "../components/about/About";
import Domains from "../components/Domains/Domains";
import Events from "../components/Events/Events";
import Teams from "../components/Teams/Teams";
import Contact from "../components/contact/Contact";
import GridBackground from "../components/ui/GridBackground";

const Home = () => {
  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-[#06243d] via-[#03121f] to-black pointer-events-none" />
      <GridBackground />

      <div className="relative z-10">
        <Navbar />

        <div data-section="home">
          <HeroSection />
        </div>

        <div data-section="about">
          <About />
        </div>
        <div data-section="domains">
          <Domains />
        </div>

        <div data-section="events">
          <Events />
        </div>

        <div data-section="teams">
          <Teams />
        </div>
        <div data-section="contact">
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default Home;