import { useState } from "react";
import ShopNavbar from "./components/ShopNavbar";
import Home from "./components/Home";
import Products from "./components/Products";
import About from "./components/About";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";

function App() {
  const [page, setPage] = useState("home");
  const [cartCount, setCartCount] = useState(0);

  const renderPage = () => {
    if (page === "home") return <Home />;
    if (page === "products")
      return <Products setCartCount={setCartCount} />;
    if (page === "checkout")
      return <Checkout cartCount={cartCount} />;
    if (page === "about") return <About />;
  };

  return (
    <div className="app-wrapper">
      <ShopNavbar setPage={setPage} cartCount={cartCount} />

      {/* This area grows to push footer down */}
      <main className="app-content">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}

export default App;