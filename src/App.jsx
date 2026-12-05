import { useEffect, useState } from "react";
import Header from "./components/Header/Header";

function App() {
  const [language, setLanguage] = useState("fa");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <>
      <Header language={language} setLanguage={setLanguage} />

      <main>
        <section id="home">
          <h1>{language === "fa" ? "نمونه‌کارهای من" : "My Portfolio"}</h1>
        </section>
      </main>
    </>
  );
}

export default App;
