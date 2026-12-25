import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import BsNavbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";

const Navbar = () => {
  return (
    <BsNavbar expand="lg" className="solix-navbar">
      <Container fluid className="px-4">
        <BsNavbar.Brand as={Link} to="/#home" className="brand">
          ☀ Solix
        </BsNavbar.Brand>

        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />

        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto nav-links">
            <Nav.Link as={Link} to="/#home">Home</Nav.Link>
            <Nav.Link as={Link} to="/#about">About</Nav.Link>
            <Nav.Link as={Link} to="/#plans">Solar Plans</Nav.Link>
            <Nav.Link as={Link} to="/#services">Services</Nav.Link>
            <Nav.Link as={Link} to="/#contact">Contact</Nav.Link>
          </Nav>

          <div className="admin-btn">
            <Button as={Link} to="/admin-login" className="login-btn">
              Admin Login
            </Button>
          </div>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navbar;