import React, {useState} from "react";
import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo.png";
import "../../styles/HeaderStyle.css";

function Header() {
const [nav,setNav] = useState(false);

const changeValueOnScroll = ()=> {

  const scrollValue = document?.documentElement?.scrollTop;
  scrollValue > 100 ? setNav(true) : setNav(false); 
};

window.addEventListener("scroll",changeValueOnScroll);

  return (
    <header>
      <Navbar collapseOnSelect expand="lg" 
      className={`${nav === true ? "sticky" : ""}`}
      >
        <Container>
          <Navbar.Brand as={Link} to="/" className="logo">
            <img
              src={logo}
              alt="Logo"
              width="40"
              height="40"
              className="me-2"
            />
            HRMS
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />

          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto nav-menu">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/menu">Our Menu</Nav.Link>
              <Nav.Link as={Link} to="/shop">Shop</Nav.Link>
              <Nav.Link as={Link} to="/blog">Blog</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

              <Nav.Link as={Link} to="/">
                <i className="bi bi-backpack"></i>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;