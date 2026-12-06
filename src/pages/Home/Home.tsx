import Footer from "../../components/Layout/Footer";
import Header from "../../components/Layout/Header";
import ExperienceSection from "../../components/sections/ExperienceSection";
import HeroSection from "../../components/sections/HeroSection";
import ProjectsSection from "../../components/sections/ProjectsSection";
import TechStackSection from "../../components/sections/TechStackSection";
import "./Home.style.css";

function Home(){return <><Header/><main className="home-page" id="inicio"><HeroSection/><ProjectsSection/><ExperienceSection/><TechStackSection/></main><Footer/></>}
export default Home;
