import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <BsNavbar 
      expand="lg" 
      variant="dark" 
      className="custom-navbar"
      expanded={expanded}
      onToggle={() => setExpanded(!expanded)}
    >
      <Container>
        <BsNavbar.Brand as={Link} to="/" className="brand-text">
          RECIO
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" onClick={() => setExpanded(!expanded)} />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              Home
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/about" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              About
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/skills" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              Skills
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/contact" 
              onClick={() => setExpanded(false)}
              className="nav-link-custom"
            >
              Contact
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;
