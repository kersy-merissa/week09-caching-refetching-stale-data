import { NavLink, Route, Routes } from 'react-router';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OrderPage from './pages/OrderPage';

export default function App() {
  return (
    <main>
      <header>
        <h1>Mini-Shop</h1>
        <nav>
          <NavLink to="/" end>
            Products
          </NavLink>
          <NavLink to="/order">Order status</NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/order" element={<OrderPage />} />
      </Routes>
    </main>
  );
}