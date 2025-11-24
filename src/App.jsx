import { useState } from "react";
import Navbar from "./components/Navbar";
import FloatingParticles from "./components/FloatingParticles";
import LifeAtWork from "./components/LifeAtWork";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("life");

  const renderContent = () => {
    switch (activeTab) {
      case "life":
        return <LifeAtWork />;
      case "projects":
        return <Projects />;
      case "research":
        return <Research />;
      case "contact":
        return <Contact />;
      default:
        return <LifeAtWork />;
    }
  };

  return (
    <>
      <FloatingParticles />
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="content">{renderContent()}</div>
      <Footer />
    </>
  );
}

export default App;
