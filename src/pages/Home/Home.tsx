import Footer from "../../components/Layout/Footer";
import Header from "../../components/Layout/Header";
import AboutSection from "../../components/sections/AboutSection";
import ExperienceSection from "../../components/sections/ExperienceSection";
import HeroSection from "../../components/sections/HeroSection";
import ProjectsSection from "../../components/sections/ProjectsSection";
import TechStackSection from "../../components/sections/TechStackSection";
import "./Home.style.css";

function Home() {
  return (
    <>
      <Header />
      <main className="home-page">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <TechStackSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}

export default Home;
