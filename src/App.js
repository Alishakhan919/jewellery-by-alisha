import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const products = [
    {
      name: "Blue Drop Earrings",
      price: "₹559",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908"
    },
    {
      name: "Gold Twist Hoops",
      price: "₹150",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638"
    },
    {
      name: "Pearl Bracelet",
      price: "₹249",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338"
    },
    {
      name: "Cushion Cut Solitare Ring",
      price: "₹999",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e"
    },
    {
      name: "Dangle Earrings",
      price: "₹349",
      image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584"
    },
    {
      name: "Princess Chain",
      price: "₹499",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f"
    }
  ];

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const addToWishlist = (item) => {
    setWishlist([...wishlist, item]);
  };

  return (
    <div style={{ backgroundColor: "#FFF8F3" }}>
      
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <a
            className="navbar-brand fw-bold"
            href="/"
            style={{ color: "#D4A389" }}
          >
            Jewellery by Alisha
          </a>

          <div className="ms-auto d-flex align-items-center">
            <a
              href="/"
              className="me-3 text-dark text-decoration-none"
            >
              Home
            </a>

            <a
              href="#products"
              className="me-3 text-dark text-decoration-none"
            >
              Shop
            </a>

            <a
              href="#about"
              className="me-4 text-dark text-decoration-none"
            >
              About
            </a>

            <span className="me-3 fw-bold">
              ❤️ Wishlist ({wishlist.length})
            </span>

            <span className="fw-bold">
              🛒 Cart ({cart.length})
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container py-5">
        <div className="row align-items-center">

          <div className="col-md-6">
            <h1
              className="display-4 fw-bold"
              style={{ color: "#D4A373" }}
            >
              Anti Tarnish Jewellery
            </h1>

            <p className="lead">
              Waterproof • Skin Friendly • Everyday Wear
            </p>

            <h4>Starting From ₹150</h4>

            <button className="btn btn-dark mt-3">
              Shop Collection
            </button>
          </div>

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d"
              alt="Jewellery"
              className="img-fluid rounded shadow"
            />
          </div>

        </div>
      </div>

      {/* Features */}
      <div className="container text-center py-4">
        <div className="row">
          <div className="col-md-3">
            <h5>✨ Anti Tarnish</h5>
          </div>

          <div className="col-md-3">
            <h5>💧 Waterproof</h5>
          </div>

          <div className="col-md-3">
            <h5>🌸 Skin Friendly</h5>
          </div>

          <div className="col-md-3">
            <h5>🚚 Fast Delivery</h5>
          </div>
        </div>
      </div>

      {/* Products */}
      <div id="products" className="container py-5">
        <h2 className="text-center mb-5">
          Best Sellers
        </h2>

        <div className="row">
          {products.map((item, index) => (
            <div
              className="col-md-4 mb-4"
              key={index}
            >
              <div className="card border-0 shadow-sm h-100">

                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                  style={{
                    height: "300px",
                    objectFit: "cover"
                  }}
                />

                <div className="card-body text-center">
                  <h5>{item.name}</h5>

                  <p className="fw-bold">
                    {item.price}
                  </p>

                  <button
                    className="btn btn-dark me-2"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="btn btn-outline-danger"
                    onClick={() => addToWishlist(item)}
                  >
                    ❤️
                  </button>

                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

      {/* About */}
      <div
        id="about"
        className="container py-5 text-center"
      >
        <h2>About Jewellery by Alisha</h2>

        <p className="mt-3">
          We create affordable anti-tarnish jewellery
          designed for everyday wear.
          Our collection is waterproof, skin-friendly
          and perfect for elevating your style.
        </p>
      </div>

      {/* Contact */}
      <div className="container py-5">
        <h2 className="text-center mb-4">
          Contact Us
        </h2>

        <form>
          <input
            type="text"
            placeholder="Your Name"
            className="form-control mb-3"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="form-control mb-3"
          />

          <textarea
            rows="4"
            placeholder="Message"
            className="form-control mb-3"
          ></textarea>

          <button className="btn btn-dark">
            Send Message
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer
        className="text-center py-4"
        style={{
          backgroundColor: "#ffffff"
        }}
      >
        <p className="mb-0">
          © 2025 Jewellery by Alisha | Affordable Anti Tarnish Jewellery
        </p>
      </footer>

    </div>
  );
}

export default App;