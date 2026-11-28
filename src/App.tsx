
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Products from "./pages/Products";
import Drums from "./pages/Drums";
import Stock from "./pages/Stock";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";
import Allocations from "./pages/Allocations";
import ScrapRecords from "./pages/ScrapRecords";
function Dashboard() {
  return (
    <section className="dashboard-content">
      <div className="page-heading">
        <div>
          <h1>Overview</h1>
          <p>Welcome to CablePro Management System</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon blue">📦</span>
          <p>Total Products</p>
          <h2>View Products</h2>
          <small>Manage registered products</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon green">🛢️</span>
          <p>Inventory</p>
          <h2>Drums</h2>
          <small>Manage cable drums</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon orange">👥</span>
          <p>Customers</p>
          <h2>Customers</h2>
          <small>Manage customers</small>
        </div>

        <div className="stat-card">
          <span className="stat-icon purple">🛒</span>
          <p>Orders</p>
          <h2>Orders</h2>
          <small>Manage customer orders</small>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <h3>Welcome to CablePro</h3>
        </div>
        <p>Your cable inventory management dashboard.</p>
        <p>Use the sidebar to manage your products and inventory.</p>
      </section>
    </section>
  );
}

function AppLayout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <span>⚡</span> CablePro
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          <Link className="nav-link" to="/">▦ Dashboard</Link>
          <Link className="nav-link" to="/products">📦 Products</Link>
          <Link className="nav-link" to="/drums">🛢️ Drums</Link>
          <Link className="nav-link" to="/stock">📊 Stock</Link>
          <Link className="nav-link" to="/customers">👥 Customers</Link>
          <Link className="nav-link" to="/orders">🛒 Orders</Link>
          <Link className="nav-link" to="/allocations">✂️ Allocations</Link>
          <Link className="nav-link" to="/scrap-records"> ♻️ Scrap Records</Link>
        </nav>

        <div className="sidebar-bottom">
          <p>Inventory Management</p>
          <small>Version 1.0.0</small>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>CablePro Management System</h2>
            <p>Inventory Management Dashboard</p>
          </div>

          <div className="profile">
            <span>👤</span>
            <div>
              <strong>Administrator</strong>
              <small>System Admin</small>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/drums" element={<Drums />} />
          <Route path="/stock" element={<Stock />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/allocations" element={<Allocations />} />
<Route path="/scrap-records" element={<ScrapRecords />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
