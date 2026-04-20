import { useState, useEffect } from 'react';
import './App.css';

function App() {
  // --- 1. STATE MANAGEMENT ---
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // Real sites track the items, not just a count
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  // Form States
  const [form, setForm] = useState({ name: "", price: "" });

  // --- 2. DATA FETCHING (SIMULATED API) ---
  useEffect(() => {
    const loadData = () => {
      const savedProducts = localStorage.getItem("inventory");
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      } else {
        const defaultData = [
          { id: 1, name: "Premium Laptop", price: 999, category: "Electronics" },
          { id: 2, name: "Wireless Headphones", price: 199, category: "Accessories" },
          { id: 3, name: "Smart Watch", price: 250, category: "Tech" },
          { id: 4, name: "Mechanical Keyboard", price: 120, category: "Accessories" },
        ];
        setProducts(defaultData);
      }
      setIsLoading(false);
    };
    setTimeout(loadData, 1200);
  }, []);

  // --- 3. PERSISTENCE (AUTO-SAVE) ---
  useEffect(() => {
    localStorage.setItem("inventory", JSON.stringify(products));
  }, [products]);

  // --- 4. PROFESSIONAL FUNCTIONS ---

  // Add Product with Validation
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) {
      alert("Please fill in all fields");
      return;
    }

    const newEntry = {
      id: crypto.randomUUID(), // Pro way to generate unique IDs
      name: form.name,
      price: parseFloat(form.price),
      category: "New Arrival"
    };

    setProducts(prev => [newEntry, ...prev]);
    setForm({ name: "", price: "" }); // Reset form
  };

  // Cart Logic (Tracking Total)
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalPrice = cart.reduce((acc, curr) => acc + curr.price, 0);

  // Search Logic (Optimized)
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return <div className="loader"><h2>Initializing Store...</h2></div>;
  }

  return (
    <div className={darkMode ? "dark-theme app-wrapper" : "light-theme app-wrapper"}>
      <div className="container">
        
        {/* HEADER SECTION */}
        <header className="glass-header">
          <div className="logo-section">
            <h1>Quick<span>Store</span></h1>
          </div>
          <div className="status-bar">
            <div className="cart-indicator">
              <span>🛒 {cart.length} Items</span>
              <span className="total-badge">${totalPrice.toLocaleString()}</span>
            </div>
            <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
            <button className="clear-btn" onClick={() => setCart([])}>Empty</button>
          </div>
        </header>

        {/* SEARCH & ADD SECTION */}
        <section className="controls">
          <input 
            className="main-search"
            placeholder="Search our catalog..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
          
          <form className="add-form" onSubmit={handleAddProduct}>
            <input 
              placeholder="Item Name" 
              value={form.name} 
              onChange={(e) => setForm({...form, name: e.target.value})} 
            />
            <input 
              type="number" 
              placeholder="Price" 
              value={form.price} 
              onChange={(e) => setForm({...form, price: e.target.value})} 
            />
            <button type="submit">Create Product</button>
          </form>
        </section>

        {/* PRODUCT GRID */}
        <main className="product-grid">
          {filteredProducts.map((item) => (
            <div key={item.id} className="product-card">
              <div className="card-content">
                <span className="category-tag">{item.category}</span>
                <h3>{item.name}</h3>
                <p className="price-text">${item.price}</p>
                <button className="buy-btn" onClick={() => addToCart(item)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </main>
        
        {filteredProducts.length === 0 && (
          <div className="no-results">No products found matching your search.</div>
        )}
      </div>
    </div>
  );
}

export default App;