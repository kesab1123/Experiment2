import { useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Badge from "react-bootstrap/Badge";

function Products({ setCartCount }) {
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 2999,
      category: "Electronics",
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1518441902117-f0a6c6d1b0f1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 4999,
      category: "Electronics",
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 1999,
      category: "Electronics",
      rating: 4.2,
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155228b7d4?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 4,
      name: "Laptop Backpack",
      price: 1499,
      category: "Accessories",
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1585386959984-a4155228b7d4?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 5,
      name: "Gaming Mouse",
      price: 1299,
      category: "Accessories",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1587202372775-e229f172b9d1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 6,
      name: "Mechanical Keyboard",
      price: 3499,
      category: "Accessories",
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 7,
      name: "Running Shoes",
      price: 3999,
      category: "Fashion",
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 8,
      name: "Men's Jacket",
      price: 2599,
      category: "Fashion",
      rating: 4.1,
      image:
        "https://images.unsplash.com/photo-1520975922375-6b0c7c7c63b1?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 9,
      name: "Coffee Maker",
      price: 4499,
      category: "Home",
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1509460913899-515f1df34fea?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 10,
      name: "Office Chair",
      price: 6999,
      category: "Home",
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1598300057266-4c9c1f35d1c6?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 11,
      name: "Air Fryer",
      price: 5999,
      category: "Home",
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1606813903381-16adf8c31d8d?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 12,
      name: "Fitness Band",
      price: 2499,
      category: "Electronics",
      rating: 4.2,
      image:
        "https://images.unsplash.com/photo-1556400454-3f1d7b41f5d1?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container fluid className="my-5 px-5">
      <h2 className="text-center mb-4 fw-bold">
        Explore Products
      </h2>

      {/* Search */}
      <Form.Control
        type="text"
        placeholder="Search products..."
        className="mb-4"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <Row className="g-4">
        {filteredProducts.map(p => (
          <Col xl={3} lg={4} md={6} key={p.id}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                src={p.image}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <Card.Body>
                <Badge bg="secondary" className="mb-2">
                  {p.category}
                </Badge>

                <Card.Title className="fs-6">
                  {p.name}
                </Card.Title>

                <Card.Text className="mb-1">
                  ⭐ {p.rating}
                </Card.Text>

                <Card.Text className="fw-bold">
                  ₹ {p.price}
                </Card.Text>

                <Button
                  variant="primary"
                  className="w-100"
                  onClick={() => setCartCount(prev => prev + 1)}
                >
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}

        {filteredProducts.length === 0 && (
          <p className="text-center">No products found</p>
        )}
      </Row>
    </Container>
  );
}

export default Products;