import ContactMe from "./components/ContactMe/ContactMe";
import Footer from "./components/Footer/Footer";
import HeroSection from "./components/HeroSection/HeroSection";
import MoreAboutMeSection from "./components/MoreAboutMeSection/MoreAboutMeSection";
import MyProjectsSection from "./components/MyProjectsSection/MyProjectsSection";
import NavBar from "./components/NavBar/NavBar";
import Services from "./components/Services/Services";
import FramerTest from "./FramerTest";

function App() {
  return (
    <div
      className={`flex flex-col place-content-center place-items-center gap-20 md:gap-10 dark:bg-dark-500 dark:text-light-500 text-dark-300 bg-light-500`}
    >
      <NavBar />
      <HeroSection />
      <Services />
      <MoreAboutMeSection />
      <MyProjectsSection />
      <ContactMe />
      <Footer />
    </div>
  );
}

export default App;
