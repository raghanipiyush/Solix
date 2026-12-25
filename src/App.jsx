import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Plans from "./Pages/Plans";
import Services from "./Pages/Services";
import Contact from "./Pages/Contact";
import Plandetails from "./Pages/Plandetails";
import Adminlogin from "./Pages/Adminlogin";
import Admindashboard from "./Pages/Admindashboard";

const HomePage = () => {
  return (
    <>
      <Home />
      <About />
      <Plans />
      <Services />
      <Contact />
    </>
  );
};

const ScrollHandler = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <>
      <Navbar />
      <ScrollHandler />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/plans/:id" element={<Plandetails />} />
        <Route path="/admin-login" element={<Adminlogin />} />
        <Route path="/admin-dashboard" element={<Admindashboard />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;