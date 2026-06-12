import { useEffect, useState } from "react";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Achievements from "./components/Achievements";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Personal from "./components/Personal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ExecutiveBanner from "./components/ExecutiveBanner";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <main
      className="
      bg-[#1B2A4A]
      text-[#F5F0E8]
      overflow-hidden
      "
    >
      <ScrollProgress />

      <Navbar />

      <Hero />

      <ExecutiveBanner />

      <About />

      <Timeline />

      <Achievements />

      <Skills />

      <Education />

      <Personal />

      <Contact />

      <Footer />
    </main>
  );
}

export default App;
