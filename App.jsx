import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Order from "./components/Order";
import Contact from "./components/Contact";
import Address from "./components/Address";
import About from "./components/About";

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Home",
    "Services",
    "Gallery",
    "Order",
    "Contact",
    "Address",
    "About",
  ];

  const handleClick = (link) => {
    setCurrentPage(link);
    setMenuOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case "Home":
        return <Home />;

      case "Services":
        return <Services />;

      case "Gallery":
        return <Gallery />;

      case "Order":
        return <Order />;

      case "Contact":
        return <Contact />;

      case "Address":
        return <Address />;

      case "About":
        return <About /> 

      default:
        return (
          <h1 className="text-white">
            Page Not Found
          </h1>
        );
    }
  };

  return (
    <div className="bg-dark min-vh-100">
      <Navbar
        links={links}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        handleClick={handleClick}
      />

      <div className="container-fluid px-3 px-md-5 pt-5 mt-5 text-center">
        <div className="d-flex justify-content-center align-items-center">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;