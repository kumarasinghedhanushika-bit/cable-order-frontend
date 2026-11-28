import { useEffect, useState } from "react";
import {
getOrders,
getCustomers,
getProducts,
createOrder,
createOrderLine,
} from "../services/api";

interface Customer {
id: number;
name: string;
phone?: string | null;
email?: string | null;
type?: string;
}

interface Product {
id: number;
name: string;
code: string;
pricePerMetre: number;
minCutLength: number;
}

interface OrderLine {
id: number;
orderId: number;
productId: number;
lengthMetres: number;
pricePerMetre: number;
lineTotal: number;
}

interface Order {
id: number;
orderNumber: string;
customerId: number;
customer?: Customer;
lines?: OrderLine[];
status: string;
createdAt: string;
}

interface OrderLineInput {
productId: string;
lengthMetres: string;
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.ord-root {
--indigo: #4f46e5;
--indigo-soft: #eef2ff;
--teal: #0d9488;
--teal-soft: #ccfbf1;
--amber: #d97706;
--amber-soft: #fef3c7;
--rose: #e11d48;
--rose-soft: #ffe4e6;
--ink: #0f172a;
--muted: #64748b;
--line: #e2e8f0;
--card: #ffffff;
--bg: #f5f7ff;

font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
color: var(--ink);
background: var(--bg);
min-height: 100vh;
padding: 32px;
box-sizing: border-box;
-webkit-font-smoothing: antialiased;
}
.ord-root * { box-sizing: border-box; }

/* Header */
.ord-hero {
background: linear-gradient(120deg, #4f46e5 0%, #7c3aed 45%, #0d9488 100%);
border-radius: 20px;
padding: 28px 32px;
color: #fff;
display: flex;
justify-content: space-between;
align-items: center;
gap: 16px;
flex-wrap: wrap;
box-shadow: 0 12px 30px -12px rgba(79, 70, 229, 0.55);
}
.ord-hero h1 {
margin: 0 0 6px;
font-size: 28px;
font-weight: 800;
letter-spacing: -0.02em;
}
.ord-hero p {
margin: 0;
opacity: 0.85;
font-size: 15px;
}
.ord-create-btn {
background: #fff;
color: var(--indigo);
border: none;
padding: 12px 22px;
border-radius: 999px;
font-family: inherit;
font-weight: 700;
font-size: 14px;
cursor: pointer;
box-shadow: 0 8px 18px -8px rgba(0, 0, 0, 0.35);
transition: transform 0.15s ease;
white-space: nowrap;
}
.ord-create-btn:hover { transform: translateY(-1px); }

/* Stat cards */
.ord-stats {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
gap: 16px;
margin: 24px 0;
}
.ord-stat {
background: var(--card);
border-radius: 16px;
padding: 20px;
border: 1px solid var(--line);
display: flex;
align-items: center;
gap: 14px;
transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.ord-stat:hover {
transform: translateY(-2px);
box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
}
.ord-stat-icon {
width: 46px;
height: 46px;
border-radius: 14px;
display: grid;
place-items: center;
font-size: 20px;
flex-shrink: 0;
}
.ord-stat-label {
font-size: 13px;
color: var(--muted);
font-weight: 500;
}
.ord-stat-value {
font-size: 24px;
font-weight: 700;
letter-spacing: -0.02em;
margin-top: 2px;
}

/* Messages */
.ord-msg {
margin: 0 0 20px;
padding: 12px 16px;
border-radius: 12px;
font-size: 14px;
font-weight: 500;
}
.ord-msg-error { background: var(--rose-soft); color: #be123c; }
.ord-msg-success { background: var(--teal-soft); color: #0f766e; }

/* Panels */
.ord-panel {
background: var(--card);
border-radius: 20px;
border: 1px solid var(--line);
padding: 28px;
margin-bottom: 24px;
box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}
.ord-panel-title {
display: flex;
align-items: center;
gap: 10px;
margin: 0 0 22px;
}
.ord-panel-title h2 {
margin: 0;
font-size: 18px;
font-weight: 700;
}
.ord-dot {
width: 10px;
height: 10px;
border-radius: 50%;
background: linear-gradient(135deg, #4f46e5, #0d9488);
flex-shrink: 0;
}
.ord-subtitle {
font-size: 13px;
font-weight: 700;
color: var(--indigo);
text-transform: uppercase;
letter-spacing: 0.06em;
margin: 24px 0 14px;
}

/* Form */
.ord-form-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
gap: 18px;
}
.ord-field label {
display: block;
font-size: 13px;
font-weight: 600;
color: var(--muted);
margin-bottom: 8px;
text-transform: uppercase;
letter-spacing: 0.06em;
}
.ord-field input,
.ord-field select {
width: 100%;
padding: 12px 14px;
border-radius: 12px;
border: 1.5px solid var(--line);
background: #fff;
font-family: inherit;
font-size: 14px;
color: var(--ink);
outline: none;
transition: border-color 0.2s, box-shadow 0.2s;
}
.ord-field select {
appearance: none;
background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
background-repeat: no-repeat;
background-position: right 14px center;
padding-right: 38px;
}
.ord-field input:focus,
.ord-field select:focus {
border-color: var(--indigo);
box-shadow: 0 0 0 4px var(--indigo-soft);
}

/* Order line rows */
.ord-line-row {
display: grid;
grid-template-columns: 1fr 1fr auto;
gap: 14px;
align-items: end;
padding: 16px;
margin-bottom: 12px;
background: #f8fafc;
border: 1px dashed #cbd5e1;
border-radius: 14px;
}
.ord-line-remove {
padding: 12px 16px;
border-radius: 12px;
border: none;
background: var(--rose-soft);
color: #be123c;
font-family: inherit;
font-weight: 600;
font-size: 13px;
cursor: pointer;
transition: background 0.2s;
white-space: nowrap;
}
.ord-line-remove:hover:not(:disabled) { background: #fecdd3; }
.ord-line-remove:disabled { opacity: 0.4; cursor: not-allowed; }

.ord-add-line {
background: var(--indigo-soft);
color: var(--indigo);
border: 1.5px dashed #a5b4fc;
padding: 11px 18px;
border-radius: 12px;
font-family: inherit;
font-weight: 600;
font-size: 14px;
cursor: pointer;
transition: background 0.2s;
}
.ord-add-line:hover { background: #e0e7ff; }

.ord-actions {
margin-top: 22px;
display: flex;
gap: 12px;
flex-wrap: wrap;
}
.ord-save {
padding: 13px 26px;
border: none;
border-radius: 12px;
background: linear-gradient(120deg, #4f46e5, #7c3aed);
color: #fff;
font-family: inherit;
font-weight: 700;
font-size: 15px;
cursor: pointer;
box-shadow: 0 10px 20px -10px rgba(79, 70, 229, 0.7);
transition: transform 0.15s ease, opacity 0.2s ease;
}
.ord-save:hover:not(:disabled) { transform: translateY(-1px); }
.ord-save:disabled {
opacity: 0.45;
cursor: not-allowed;
box-shadow: none;
}
.ord-cancel {
padding: 13px 24px;
border: 1.5px solid var(--line);
border-radius: 12px;
background: #fff;
color: var(--muted);
font-family: inherit;
font-weight: 600;
font-size: 15px;
cursor: pointer;
transition: background 0.2s;
}
.ord-cancel:hover:not(:disabled) { background: #f8fafc; }
.ord-cancel:disabled { opacity: 0.5; cursor: not-allowed; }

/* Table */
.ord-table-wrap {
overflow-x: auto;
border-radius: 14px;
border: 1px solid var(--line);
}
.ord-table {
width: 100%;
border-collapse: collapse;
font-size: 14px;
}
.ord-table thead th {
background: #f8fafc;
text-align: left;
padding: 14px 18px;
font-size: 12px;
font-weight: 700;
text-transform: uppercase;
letter-spacing: 0.06em;
color: var(--muted);
border-bottom: 1px solid var(--line);
white-space: nowrap;
}
.ord-table tbody td {
padding: 14px 18px;
border-bottom: 1px solid #f1f5f9;
color: var(--ink);
white-space: nowrap;
vertical-align: middle;
}
.ord-table tbody tr:last-child td { border-bottom: none; }
.ord-table tbody tr:hover td { background: #fafbff; }

.ord-id { font-weight: 700; color: var(--indigo); }
.ord-number {
display: inline-block;
padding: 4px 10px;
border-radius: 8px;
background: linear-gradient(120deg, #eef2ff, #ccfbf1);
font-weight: 600;
font-size: 13px;
}
.ord-customer { font-weight: 600; }
.ord-muted { color: var(--muted); }

.ord-chip {
display: inline-flex;
align-items: center;
padding: 5px 12px;
border-radius: 999px;
font-weight: 600;
font-size: 12px;
letter-spacing: 0.02em;
}
.ord-chip-placed { background: var(--amber-soft); color: var(--amber); }
.ord-chip-done { background: var(--teal-soft); color: var(--teal); }
.ord-chip-cancel { background: var(--rose-soft); color: #be123c; }
.ord-chip-default { background: var(--indigo-soft); color: var(--indigo); }
.ord-chip-indigo { background: var(--indigo-soft); color: var(--indigo); }
.ord-chip-teal { background: var(--teal-soft); color: var(--teal); }

.ord-btn-view {
padding: 7px 14px;
border-radius: 9px;
border: 1px solid transparent;
background: var(--indigo-soft);
color: var(--indigo);
font-family: inherit;
font-size: 13px;
font-weight: 600;
cursor: pointer;
transition: background 0.2s, transform 0.15s;
}
.ord-btn-view:hover { background: #e0e7ff; transform: translateY(-1px); }

.ord-empty {
text-align: center;
padding: 36px !important;
color: var(--muted);
}
.ord-loading {
color: var(--muted);
font-size: 14px;
padding: 12px 0;
}

/* Modal */
.ord-overlay {
position: fixed;
inset: 0;
background: rgba(15, 23, 42, 0.45);
backdrop-filter: blur(4px);
display: flex;
align-items: center;
justify-content: center;
padding: 20px;
z-index: 1000;
font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
}
.ord-modal {
background: #fff;
border-radius: 22px;
width: 100%;
max-width: 760px;
max-height: 90vh;
overflow-y: auto;
padding: 28px;
color: var(--ink);
box-shadow: 0 30px 60px -20px rgba(15, 23, 42, 0.45);
box-sizing: border-box;
}
.ord-modal-header {
display: flex;
justify-content: space-between;
align-items: center;
margin-bottom: 18px;
}
.ord-modal-header h2 {
margin: 0;
font-size: 22px;
font-weight: 800;
letter-spacing: -0.02em;
}
.ord-modal-close {
width: 36px;
height: 36px;
border-radius: 10px;
border: none;
background: var(--rose-soft);
color: #be123c;
font-size: 20px;
line-height: 1;
cursor: pointer;
transition: background 0.2s;
}
.ord-modal-close:hover { background: #fecdd3; }

.ord-info-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
gap: 12px;
background: #f8fafc;
border: 1px solid var(--line);
border-radius: 16px;
padding: 18px;
margin-bottom: 8px;
}
.ord-info-item span {
display: block;
font-size: 12px;
font-weight: 600;
color: var(--muted);
text-transform: uppercase;
letter-spacing: 0.06em;
margin-bottom: 4px;
}
.ord-info-item strong {
font-size: 14px;
font-weight: 600;
}

.ord-grand-total {
margin-top: 16px;
display: flex;
justify-content: space-between;
align-items: center;
padding: 16px 20px;
border-radius: 14px;
background: linear-gradient(120deg, #4f46e5, #0d9488);
color: #fff;
font-size: 16px;
}
.ord-grand-total strong:last-child {
font-size: 20px;
font-weight: 800;
}

.ord-modal-actions {
margin-top: 20px;
display: flex;
justify-content: flex-end;
}
.ord-modal-actions button {
padding: 11px 22px;
border-radius: 12px;
border: 1.5px solid var(--line);
background: #fff;
color: var(--muted);
font-family: inherit;
font-weight: 600;
font-size: 14px;
cursor: pointer;
transition: background 0.2s;
}
.ord-modal-actions button:hover { background: #f8fafc; }

@media (max-width: 640px) {
.ord-root { padding: 16px; }
.ord-hero h1 { font-size: 22px; }
.ord-panel { padding: 20px; }
.ord-line-row { grid-template-columns: 1fr; }
.ord-grand-total { flex-direction: column; gap: 6px; text-align: center; }
.ord-modal { padding: 20px; }
}
`;

const statusClass = (status: string) => {
switch (status) {
case "PLACED":
    return "ord-chip ord-chip-placed";
case "CANCELLED":
    return "ord-chip ord-chip-cancel";
case "COMPLETED":
case "DELIVERED":
    return "ord-chip ord-chip-done";
default:
    return "ord-chip ord-chip-default";
}
};

function Orders() {
const [orders, setOrders] = useState<Order[]>([]);
const [customers, setCustomers] = useState<Customer[]>([]);
const [products, setProducts] = useState<Product[]>([]);

const [loading, setLoading] = useState(true);
const [saving, setSaving] = useState(false);
const [showForm, setShowForm] = useState(false);

// Selected order for viewing details
const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

const [orderNumber, setOrderNumber] = useState("");
const [customerId, setCustomerId] = useState("");

const [lines, setLines] = useState<OrderLineInput[]>([
{ productId: "", lengthMetres: "" },
]);

const [error, setError] = useState("");
const [success, setSuccess] = useState("");

// Load orders, customers and products
const loadData = async () => {
try {
    setLoading(true);
    setError("");

    const [ordersData, customersData, productsData] = await Promise.all([
    getOrders(),
    getCustomers(),
    getProducts(),
    ]);

    setOrders(ordersData);
    setCustomers(customersData);
    setProducts(productsData);
} catch (err: any) {
    setError(err.message || "Failed to load order data");
} finally {
    setLoading(false);
}
};

useEffect(() => {
loadData();
}, []);

// Reset create order form
const resetForm = () => {
setOrderNumber("");
setCustomerId("");
setLines([{ productId: "", lengthMetres: "" }]);
setShowForm(false);
};

// Add another product line
const addLine = () => {
setLines([...lines, { productId: "", lengthMetres: "" }]);
};

// Remove product line
const removeLine = (index: number) => {
if (lines.length === 1) return;

setLines(lines.filter((_, i) => i !== index));
};

// Update product line
const updateLine = (
index: number,
field: keyof OrderLineInput,
value: string
) => {
setLines((previous) =>
    previous.map((line, i) =>
    i === index ? { ...line, [field]: value } : line
    )
);
};

// Create new order
const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();

if (!orderNumber.trim()) {
    setError("Order number is required");
    return;
}

if (!customerId) {
    setError("Please select a customer");
    return;
}

if (lines.some((line) => !line.productId || !line.lengthMetres)) {
    setError("Please select a product and enter length for every line");
    return;
}

for (const line of lines) {
    const product = products.find((p) => p.id === Number(line.productId));

    const length = Number(line.lengthMetres);

    if (!product || !Number.isInteger(length) || length <= 0) {
    setError("Please enter valid product lengths");
    return;
    }

    if (length < product.minCutLength) {
    setError(
        `${product.name} minimum cut length is ${product.minCutLength} metres`
    );
    return;
    }
}

try {
    setSaving(true);
    setError("");
    setSuccess("");

    const newOrder = await createOrder({
    orderNumber: orderNumber.trim(),
    customerId: Number(customerId),
    });

    for (const line of lines) {
    await createOrderLine({
        orderId: newOrder.id,
        productId: Number(line.productId),
        lengthMetres: Number(line.lengthMetres),
    });
    }

    setSuccess("Order created successfully");
    resetForm();
    await loadData();
} catch (err: any) {
    setError(
    err.message ||
        "Failed to create order. Please check the order details."
    );
} finally {
    setSaving(false);
}
};

// Calculate order grand total
const calculateGrandTotal = (order: Order) => {
return (order.lines || []).reduce(
    (total, line) => total + Number(line.lineTotal),
    0
);
};

const placedCount = orders.filter((o) => o.status === "PLACED").length;
const totalValue = orders.reduce((sum, o) => sum + calculateGrandTotal(o), 0);

return (
<div className="ord-root">
    <style>{styles}</style>

    {/* Hero Header */}
    <header className="ord-hero">
    <div>
        <h1>Orders Management</h1>
        <p>Create and manage customer orders.</p>
    </div>

    <button
        className="ord-create-btn"
        onClick={() => {
        setShowForm(true);
        setError("");
        setSuccess("");
        }}
    >
        + Create Order
    </button>
    </header>

    {/* Stat Cards */}
    <div className="ord-stats">
    <div className="ord-stat">
        <div
        className="ord-stat-icon"
        style={{ background: "#eef2ff", color: "#4f46e5" }}
        >
        🧾
        </div>
        <div>
        <div className="ord-stat-label">Total Orders</div>
        <div className="ord-stat-value">{orders.length}</div>
        </div>
    </div>

    <div className="ord-stat">
        <div
        className="ord-stat-icon"
        style={{ background: "#fef3c7", color: "#d97706" }}
        >
        ⏳
        </div>
        <div>
        <div className="ord-stat-label">Placed</div>
        <div className="ord-stat-value">{placedCount}</div>
        </div>
    </div>

    <div className="ord-stat">
        <div
        className="ord-stat-icon"
        style={{ background: "#ccfbf1", color: "#0d9488" }}
        >
        💰
        </div>
        <div>
        <div className="ord-stat-label">Total Value</div>
        <div className="ord-stat-value">Rs. {totalValue.toLocaleString()}</div>
        </div>
    </div>
    </div>

    {/* Messages */}
    {error && <div className="ord-msg ord-msg-error">{error}</div>}
    {success && <div className="ord-msg ord-msg-success">{success}</div>}

    {/* Create Order Form */}
    {showForm && (
    <section className="ord-panel">
        <div className="ord-panel-title">
        <span className="ord-dot" />
        <h2>Create New Order</h2>
        </div>

        <form onSubmit={handleSubmit}>
        <div className="ord-form-grid">
            <div className="ord-field">
            <label>Order Number</label>
            <input
                type="text"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                placeholder="Example: ORD-002"
                required
            />
            </div>

            <div className="ord-field">
            <label>Select Customer</label>
            <select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                required
            >
                <option value="">Select Customer</option>
                {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                    {customer.name}
                </option>
                ))}
            </select>
            </div>
        </div>

        <h3 className="ord-subtitle">Order Products</h3>

        {lines.map((line, index) => (
            <div className="ord-line-row" key={index}>
            <div className="ord-field">
                <label>Product</label>
                <select
                value={line.productId}
                onChange={(e) =>
                    updateLine(index, "productId", e.target.value)
                }
                required
                >
                <option value="">Select Product</option>
                {products.map((product) => (
                    <option key={product.id} value={product.id}>
                    {product.name} ({product.code})
                    </option>
                ))}
                </select>
            </div>

            <div className="ord-field">
                <label>Length (Metres)</label>
                <input
                type="number"
                min="1"
                step="1"
                value={line.lengthMetres}
                onChange={(e) =>
                    updateLine(index, "lengthMetres", e.target.value)
                }
                placeholder="Enter metres"
                required
                />
            </div>

            <button
                type="button"
                className="ord-line-remove"
                onClick={() => removeLine(index)}
                disabled={lines.length === 1}
            >
                Remove
            </button>
            </div>
        ))}

        <button type="button" className="ord-add-line" onClick={addLine}>
            + Add Another Product
        </button>

        <div className="ord-actions">
            <button type="submit" className="ord-save" disabled={saving}>
            {saving ? "Creating..." : "Create Order"}
            </button>

            <button
            type="button"
            className="ord-cancel"
            onClick={resetForm}
            disabled={saving}
            >
            Cancel
            </button>
        </div>
        </form>
    </section>
    )}

    {/* Orders Table */}
    <section className="ord-panel">
    <div className="ord-panel-title">
        <span className="ord-dot" />
        <h2>Orders List</h2>
    </div>

    {loading ? (
        <p className="ord-loading">Loading orders...</p>
    ) : orders.length === 0 ? (
        <p className="ord-loading">No orders found.</p>
    ) : (
        <div className="ord-table-wrap">
        <table className="ord-table">
            <thead>
            <tr>
                <th>ID</th>
                <th>Order Number</th>
                <th>Customer</th>
                <th>Order Date</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
            {orders.map((order) => (
                <tr key={order.id}>
                <td className="ord-id">#{order.id}</td>
                <td>
                    <span className="ord-number">{order.orderNumber}</span>
                </td>
                <td className="ord-customer">
                    {order.customer?.name || `Customer #${order.customerId}`}
                </td>
                <td className="ord-muted">
                    {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td>
                    <span className={statusClass(order.status)}>
                    {order.status}
                    </span>
                </td>
                <td>
                    <button
                    type="button"
                    className="ord-btn-view"
                    onClick={() => setSelectedOrder(order)}
                    >
                    View Details
                    </button>
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    )}
    </section>

    {/* Order Details Modal */}
    {selectedOrder && (
    <div className="ord-overlay" onClick={() => setSelectedOrder(null)}>
        <div className="ord-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ord-modal-header">
            <h2>Order Details</h2>

            <button
            type="button"
            className="ord-modal-close"
            onClick={() => setSelectedOrder(null)}
            >
            ×
            </button>
        </div>

        <div className="ord-info-grid">
            <div className="ord-info-item">
            <span>Order Number</span>
            <strong>{selectedOrder.orderNumber}</strong>
            </div>
            <div className="ord-info-item">
            <span>Customer</span>
            <strong>{selectedOrder.customer?.name || "N/A"}</strong>
            </div>
            <div className="ord-info-item">
            <span>Phone</span>
            <strong>{selectedOrder.customer?.phone || "N/A"}</strong>
            </div>
            <div className="ord-info-item">
            <span>Email</span>
            <strong>{selectedOrder.customer?.email || "N/A"}</strong>
            </div>
            <div className="ord-info-item">
            <span>Customer Type</span>
            <strong>{selectedOrder.customer?.type || "N/A"}</strong>
            </div>
            <div className="ord-info-item">
            <span>Order Date</span>
            <strong>
                {new Date(selectedOrder.createdAt).toLocaleDateString()}
            </strong>
            </div>
            <div className="ord-info-item">
            <span>Status</span>
            <strong>
                <span className={statusClass(selectedOrder.status)}>
                {selectedOrder.status}
                </span>
            </strong>
            </div>
        </div>

        <h3 className="ord-subtitle">Order Products</h3>

        {(selectedOrder.lines || []).length === 0 ? (
            <p className="ord-loading">No products found for this order.</p>
        ) : (
            <div className="ord-table-wrap">
            <table className="ord-table">
                <thead>
                <tr>
                    <th>Product</th>
                    <th>Length (m)</th>
                    <th>Price / Metre</th>
                    <th>Total</th>
                </tr>
                </thead>
                <tbody>
                {(selectedOrder.lines || []).map((line) => {
                    const product = products.find(
                    (p) => p.id === line.productId
                    );

                    return (
                    <tr key={line.id}>
                        <td className="ord-customer">
                        {product?.name || `Product #${line.productId}`}
                        </td>
                        <td>
                        <span className="ord-chip ord-chip-indigo">
                            {line.lengthMetres} m
                        </span>
                        </td>
                        <td>
                        Rs. {Number(line.pricePerMetre).toLocaleString()}
                        </td>
                        <td>
                        <span className="ord-chip ord-chip-teal">
                            Rs. {Number(line.lineTotal).toLocaleString()}
                        </span>
                        </td>
                    </tr>
                    );
                })}
                </tbody>
            </table>
            </div>
        )}

        <div className="ord-grand-total">
            <strong>Grand Total</strong>
            <strong>
            Rs. {calculateGrandTotal(selectedOrder).toLocaleString()}
            </strong>
        </div>

        <div className="ord-modal-actions">
            <button type="button" onClick={() => setSelectedOrder(null)}>
            Close
            </button>
        </div>
        </div>
    </div>
    )}
</div>
);
}

export default Orders;