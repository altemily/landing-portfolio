import Footer from "../../components/Layout/Footer";
import Header from "../../components/Layout/Header";
import ExperienceSection from "../../components/sections/ExperienceSection";
import HeroSection from "../../components/sections/HeroSection";
import ProjectsSection from "../../components/sections/ProjectsSection";
import TechStackSection from "../../components/sections/TechStackSection";
import { DEFAULT_META, useDocumentMeta } from "../../hooks/useDocumentMeta";
import "./Home.style.css";

function Home() {
  useDocumentMeta(DEFAULT_META.title, DEFAULT_META.description);
  return <><Header/><main className="home-page" id="inicio"><HeroSection/><ProjectsSection/><ExperienceSection/><TechStackSection/></main><Footer/></>;
}
export default Home;
