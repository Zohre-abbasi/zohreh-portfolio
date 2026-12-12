import { useEffect, useState } from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";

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

      <main className="page-container">
        <Hero language={language} />
        <About language={language} />
      </main>
    </>
  );
}

export default App;
