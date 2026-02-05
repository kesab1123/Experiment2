import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import Badge from "react-bootstrap/Badge";

function ShopNavbar({ setPage, cartCount }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand onClick={() => setPage("home")} style={{ cursor: "pointer" }}>
          ShopEase
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link onClick={() => setPage("home")}>Home</Nav.Link>
            <Nav.Link onClick={() => setPage("products")}>Products</Nav.Link>
            <Nav.Link onClick={() => setPage("checkout")}>
              Cart <Badge bg="success">{cartCount}</Badge>
            </Nav.Link>
            <Nav.Link onClick={() => setPage("about")}>About</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default ShopNavbar;