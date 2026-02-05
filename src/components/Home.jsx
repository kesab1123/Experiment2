import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

function Home() {
  return (
    <div className="bg-primary text-light py-5">
      <Container className="text-center">
        <h1 className="fw-bold">Welcome to ShopEase</h1>
        <p className="mt-3">
          Your one-stop shop for electronics and gadgets.
        </p>
        <Button variant="light" size="lg">
          Shop Now
        </Button>
      </Container>
    </div>
  );
}

export default Home;