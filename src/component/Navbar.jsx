import { Link } from "react-router-dom";
import { Container, Nav, Navbar as BootstrapNavbar, Button } from "react-bootstrap";

function Navbar() {
  return (
    <BootstrapNavbar expand="lg" className="top-navbar">
      <Container fluid className="px-4">
        <BootstrapNavbar.Brand as={Link} to="/#home" className="brand-logo">
          ☀ Solix
        </BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle aria-controls="main-navbar" />

        <BootstrapNavbar.Collapse id="main-navbar">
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
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
