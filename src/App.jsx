import React from "react";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Resume from "./components/Resume";
import Portfolio from "./components/Portfolio";
import StatusBar from "./components/StatusBar";

export default function App() {
  const pages = { about: "about", resume: "resume", projects: "portfolio", portfolio: "portfolio" };
  const [activePage, setActivePageState] = useState(
    () => pages[window.location.hash.slice(1)] || "about"
  );
  const setActivePage = (page) => {
    setActivePageState(page);
    window.history.replaceState(null, "", page === "about" ? " " : `#${page === "portfolio" ? "projects" : page}`);
  };

  return (
    <main>
      <Sidebar />
      <div className="main-content">
        <Navbar activePage={activePage} setActivePage={setActivePage} />
        {activePage === "about" && <About />}
        {activePage === "resume" && <Resume />}
        {activePage === "portfolio" && <Portfolio/>}
      </div>
      <StatusBar activePage={activePage} />
    </main>
  );
}
