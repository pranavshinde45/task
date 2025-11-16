import React, { useState } from "react";

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "T-Shirt", category: "Clothing", price: 25 },
  { id: 3, name: "The Great Gatsby", category: "Books", price: 15 },
  { id: 4, name: "Smartphone", category: "Electronics", price: 800 },
  { id: 5, name: "Jeans", category: "Clothing", price: 50 },
  { id: 6, name: "Sapiens", category: "Books", price: 20 },
];

function App() {
  const [products] = useState(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState({});

  const categories = ["All", "Electronics", "Books", "Clothing"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev[product.id];
      return {
        ...prev,
        [product.id]: existing
          ? { ...existing, qty: existing.qty + 1 }
          : { ...product, qty: 1 },
      };
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const total = Object.values(cart).reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  return (
    <div style={{ display: "flex", gap: "40px", padding: "20px" }}>
      {/* Product Section */}
      <div style={{ width: "60%" }}>
        <h2>Product List</h2>

        {/* Category Filter */}
        <div style={{ marginBottom: "15px" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                marginRight: "10px",
                padding: "8px 16px",
                background: selectedCategory === cat ? "#333" : "#eee",
                color: selectedCategory === cat ? "white" : "black",
                borderRadius: "5px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{p.name}</h3>
            <p>Category: {p.category}</p>
            <p>Price: ${p.price}</p>
            <button
              onClick={() => addToCart(p)}
              style={{
                padding: "8px 14px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <div style={{ width: "35%" }}>
        <h2>Shopping Cart</h2>

        {Object.values(cart).length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          Object.values(cart).map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            >
              <h4>{item.name}</h4>
              <p>Quantity: {item.qty}</p>
              <p>Price: ${item.price}</p>
              <p>Total: ${item.price * item.qty}</p>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  padding: "6px 10px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </div>
          ))
        )}

        <h3>Total: ${total}</h3>
      </div>
    </div>
  );
}

export default App;
