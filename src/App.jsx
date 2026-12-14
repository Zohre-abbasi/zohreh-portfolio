import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Certificates from "./components/Certificates/Certificates";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [language, setLanguage] = useState("fa");

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("english", language === "en");
  }, [language]);

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />

      {/* <main className="page-container"> */}
      <main>
        <Hero language={language} />
        <About language={language} />
        <Skills language={language} />
        <Certificates language={language} />
        <Contact language={language} />
        <Footer language={language} />
      </main>
    </>
  );
}

export default App;
