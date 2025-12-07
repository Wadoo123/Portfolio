import Navbar from "./components/Navbar";
import Home from "./components/Home";
import TechSlider from "./components/TechSlider";
import AboutMe from "./components/About";
import Projects from "./components/Projects";
import ProjectDetail from "./components/projectsDetail";
import Contact from "./components/Contact";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* ================== HOME PAGE ================== */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <TechSlider />
              <AboutMe />
              <Projects />
              <Contact />
            </>
          }
        />

        {/* ================== PROJECT DETAIL PAGE ================== */}
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </Router>
  );
}
