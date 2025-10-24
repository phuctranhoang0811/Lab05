import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import Home from "./Home";
import New from "./News";
import Contact from "./Contact";
import Quizz from "./Quizz";

export default function Rounter() {
  const navLinkStyles = ({ isActive }) => ({
    color: isActive ? "#007bff" : "#333",
    textDecoration: isActive ? "none" : "underline",
    fontWeight: isActive ? "bold" : "normal",
    padding: "5px 10px",
  });
  //   function Home() {
  //     return <h1>Home Page</h1>;
  //   }
  //   function About() {
  //     return <h1>About</h1>;
  //   }
  //   function News() {
  //     return <h1>News</h1>;
  //   }
  //   function Quizz() {
  //     return <h1>Quizz</h1>;
  //   }
  //   function Contact() {
  //     return <h1>Contact</h1>;
  //   }
  return (
    <BrowserRouter>
      {/* Navigation with NavLink for active styling */}
      <nav style={{ marginBottom: "20px" }}>
        <NavLink to="/" style={navLinkStyles}>
          Home
        </NavLink>{" "}
        |{" "}
        <NavLink to="/about" style={navLinkStyles}>
          About
        </NavLink>{" "}
        |{" "}
        <NavLink to="/new" style={navLinkStyles}>
          News
        </NavLink>
        <NavLink to="/quizz" style={navLinkStyles}>
          Quizz
        </NavLink>{" "}
        |{" "}
        <NavLink to="/contact" style={navLinkStyles}>
          Contact
        </NavLink>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" element={<About />} /> */}
        <Route path="/new" element={<New />} />
        {/* <Route path="/quizz" element={<Quizz />} /> */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/quizz" element={<Quizz />} />
      </Routes>
    </BrowserRouter>
  );
}
