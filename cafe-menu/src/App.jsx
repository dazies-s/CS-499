import { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import MenuDetails from './pages/MenuDetails';
import About from './pages/About';
import { menu } from './data';

export default function App() {
  const [order, setOrder] = useState({});

  function addToOrder(id) {
    setOrder(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  function removeFromOrder(id) {
    setOrder(prev => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) - 1) }));
  }

  const totalItems = Object.values(order).reduce(
    (sum, quantity) => sum + quantity,
    0
  );

  function placeOrder(customerName) {
    alert(`Order placed for ${customerName}! ${totalItems} item(s).`);
    setOrder({});
  }

  return (
    <div className="page">
      <h1>Campus Cafe</h1>

      <p className="tagline">
        Fresh coffee between classes
      </p>

      <nav>
        <NavLink to="/" end>Home</NavLink>
        {' | '}
        <NavLink to="/menu">Menu</NavLink>
        {' | '}
        <NavLink to="/about">About</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/menu"
          element={
            <Menu
              menu={menu}
              order={order}
              onAdd={addToOrder}
              onRemove={removeFromOrder}
              totalItems={totalItems}
              onPlaceOrder={placeOrder}
            />
          }
        />
        <Route path="/menu/:itemId" element={<MenuDetails menu={menu} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>

      <Footer />
    </div>
  );
}