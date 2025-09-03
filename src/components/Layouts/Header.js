import React, {useState} from 'react'
import "../../Styles/HeaderStyle.css"
import { Navbar, Nav, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Logo from "../../assets/logo/logo.png"
export default function Header() {
  const [nav, setNav] = useState(false);

  // Scroll Navbar
  const changeValueOnScroll = () => {
    const scrollValue = document?.documentElement?.scrollTop;
    scrollValue > 100 ? setNav(true) : setNav(false);
  };

  window.addEventListener("scroll", changeValueOnScroll);
  return (
    <div>
    <header>
      <Navbar collapseOnSelect expand="lg"  className={`${nav === true ? "sticky" : ""}`}>
        <Container>
          <Navbar.Brand href="#home">
           <Link className='logo' to="/"><img src={Logo} alt="Logo" /> </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto">
              <Link className='nav-link' to="/">Home</Link>
              <Link className='nav-link' to="about">About</Link>
              <Link className='nav-link' to="our menu">Our Menu</Link>
              <Link className='nav-link' to="shop">Shop</Link>
              <Link className='nav-link' to="blog">Blog</Link>
              <Link className='nav-link' to="contact">Contact</Link>
              <Link className='nav-link' to="/"><i className="bi bi-bag fs-5"></i></Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
    </div>
  );
};

