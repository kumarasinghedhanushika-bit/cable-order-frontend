import { useEffect, useState } from "react";
import { getProducts } from "../services/api";

interface Product {
id: number;
code: string;
name: string;
cores: string;
crossSection: number | string;
colour: string;
pricePerMetre: number;
minCutLength: number;
status: string;
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.prd-root {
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
.prd-root * { box-sizing: border-box; }

/* Header */
.prd-hero {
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
.prd-hero h1 {
margin: 0 0 6px;
font-size: 28px;
font-weight: 800;
letter-spacing: -0.02em;
}
.prd-hero p {
margin: 0;
opacity: 0.85;
font-size: 15px;
}
.prd-hero-actions {
display: flex;
align-items: center;
gap: 12px;
flex-wrap: wrap;
}
.prd-count-pill {
background: rgba(255, 255, 255, 0.18);
border: 1px solid rgba(255, 255, 255, 0.35);
padding: 10px 18px;
border-radius: 999px;
font-weight: 600;
font-size: 14px;
white-space: nowrap;
}
.prd-toggle-btn {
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
.prd-toggle-btn:hover { transform: translateY(-1px); }

/* Stat cards */
.prd-stats {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
gap: 16px;
margin: 24px 0;
}
.prd-stat {
background: var(--card);
border-radius: 16px;
padding: 20px;
border: 1px solid var(--line);
display: flex;
align-items: center;
gap: 14px;
transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.prd-stat:hover {
transform: translateY(-2px);
box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
}
.prd-stat-icon {
width: 46px;
height: 46px;
border-radius: 14px;
display: grid;
place-items: center;
font-size: 20px;
flex-shrink: 0;
}
.prd-stat-label {
font-size: 13px;
color: var(--muted);
font-weight: 500;
}
.prd-stat-value {
font-size: 24px;
font-weight: 700;
letter-spacing: -0.02em;
margin-top: 2px;
}

/* Messages */
.prd-msg {
margin: 0 0 20px;
padding: 12px 16px;
border-radius: 12px;
font-size: 14px;
font-weight: 500;
}
.prd-msg-error { background: var(--rose-soft); color: #be123c; }
.prd-msg-success { background: var(--teal-soft); color: #0f766e; }

/* Panels */
.prd-panel {
background: var(--card);
border-radius: 20px;
border: 1px solid var(--line);
padding: 28px;
margin-bottom: 24px;
box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}
.prd-panel-title {
display: flex;
align-items: center;
gap: 10px;
margin: 0 0 6px;
}
.prd-panel-title h3 {
margin: 0;
font-size: 18px;
font-weight: 700;
}
.prd-panel-sub {
margin: 0 0 22px 20px;
font-size: 13px;
color: var(--muted);
}
.prd-dot {
width: 10px;
height: 10px;
border-radius: 50%;
background: linear-gradient(135deg, #4f46e5, #0d9488);
flex-shrink: 0;
}

/* Form */
.prd-form-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
gap: 18px;
}
.prd-field label {
display: block;
font-size: 13px;
font-weight: 600;
color: var(--muted);
margin-bottom: 8px;
text-transform: uppercase;
letter-spacing: 0.06em;
}
.prd-field input {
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
.prd-field input:focus {
border-color: var(--indigo);
box-shadow: 0 0 0 4px var(--indigo-soft);
}

.prd-actions {
margin-top: 22px;
display: flex;
gap: 12px;
flex-wrap: wrap;
}
.prd-save {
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
.prd-save:hover:not(:disabled) { transform: translateY(-1px); }
.prd-save:disabled {
opacity: 0.45;
cursor: not-allowed;
box-shadow: none;
}
.prd-cancel {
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
.prd-cancel:hover:not(:disabled) { background: #f8fafc; }
.prd-cancel:disabled { opacity: 0.5; cursor: not-allowed; }

/* Table */
.prd-table-wrap {
overflow-x: auto;
border-radius: 14px;
border: 1px solid var(--line);
}
.prd-table {
width: 100%;
border-collapse: collapse;
font-size: 14px;
}
.prd-table thead th {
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
.prd-table tbody td {
padding: 14px 18px;
border-bottom: 1px solid #f1f5f9;
color: var(--ink);
white-space: nowrap;
vertical-align: middle;
}
.prd-table tbody tr:last-child td { border-bottom: none; }
.prd-table tbody tr:hover td { background: #fafbff; }

.prd-id { font-weight: 700; color: var(--indigo); }
.prd-code {
display: inline-block;
padding: 4px 10px;
border-radius: 8px;
background: linear-gradient(120deg, #eef2ff, #ccfbf1);
font-weight: 700;
font-size: 13px;
letter-spacing: 0.03em;
}
.prd-name { font-weight: 600; }
.prd-muted { color: var(--muted); }
.prd-price { font-weight: 700; color: var(--teal); }

.prd-colour {
display: inline-flex;
align-items: center;
gap: 8px;
}
.prd-swatch {
width: 14px;
height: 14px;
border-radius: 50%;
border: 1px solid rgba(15, 23, 42, 0.15);
flex-shrink: 0;
}

.prd-chip {
display: inline-flex;
align-items: center;
padding: 5px 12px;
border-radius: 999px;
font-weight: 600;
font-size: 12px;
letter-spacing: 0.02em;
}
.prd-chip-active { background: var(--teal-soft); color: var(--teal); }
.prd-chip-inactive { background: var(--rose-soft); color: #be123c; }

.prd-btn-edit,
.prd-btn-delete {
padding: 7px 14px;
border-radius: 9px;
font-family: inherit;
font-size: 13px;
font-weight: 600;
cursor: pointer;
border: 1px solid transparent;
transition: background 0.2s, transform 0.15s;
}
.prd-btn-edit {
background: var(--indigo-soft);
color: var(--indigo);
margin-right: 8px;
}
.prd-btn-edit:hover:not(:disabled) { background: #e0e7ff; transform: translateY(-1px); }
.prd-btn-delete {
background: var(--rose-soft);
color: #be123c;
}
.prd-btn-delete:hover:not(:disabled) { background: #fecdd3; transform: translateY(-1px); }
.prd-btn-edit:disabled,
.prd-btn-delete:disabled {
opacity: 0.5;
cursor: not-allowed;
}

.prd-empty {
text-align: center;
padding: 36px !important;
color: var(--muted);
}
.prd-loading {
color: var(--muted);
font-size: 14px;
padding: 12px 0;
}

@media (max-width: 640px) {
.prd-root { padding: 16px; }
.prd-hero h1 { font-size: 22px; }
.prd-panel { padding: 20px; }
}
`;

const statusClass = (status: string) =>
status.toLowerCase() === "active"
? "prd-chip prd-chip-active"
: "prd-chip prd-chip-inactive";

function Products() {
const [products, setProducts] = useState<Product[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [success, setSuccess] = useState("");
const [showForm, setShowForm] = useState(false);
const [saving, setSaving] = useState(false);
const [editingId, setEditingId] = useState<number | null>(null);
const [deletingId, setDeletingId] = useState<number | null>(null);

const [formData, setFormData] = useState({
code: "",
name: "",
cores: "",
crossSection: "",
colour: "",
pricePerMetre: "",
minCutLength: "",
});

// Load products
const loadProducts = async () => {
try {
    setError("");
    const data = await getProducts();
    setProducts(data);
} catch {
    setError("Unable to load products. Please check the server.");
} finally {
    setLoading(false);
}
};

useEffect(() => {
loadProducts();
}, []);

// Handle input changes
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
setFormData((previous) => ({
    ...previous,
    [e.target.name]: e.target.value,
}));
};

// Reset form
const resetForm = () => {
setFormData({
    code: "",
    name: "",
    cores: "",
    crossSection: "",
    colour: "",
    pricePerMetre: "",
    minCutLength: "",
});

setEditingId(null);
};

// Open form for editing
const handleEdit = (product: Product) => {
setEditingId(product.id);

setFormData({
    code: product.code,
    name: product.name,
    cores: product.cores,
    crossSection: String(product.crossSection),
    colour: product.colour,
    pricePerMetre: String(product.pricePerMetre),
    minCutLength: String(product.minCutLength),
});

setShowForm(true);
setError("");
setSuccess("");

window.scrollTo({ top: 0, behavior: "smooth" });
};

// Delete product
const handleDelete = async (id: number) => {
const confirmed = window.confirm(
    "Are you sure you want to delete this product?"
);

if (!confirmed) return;

try {
    setDeletingId(id);
    setError("");
    setSuccess("");

    const response = await fetch(
    `http://localhost:5000/api/products/${id}`,
    {
        method: "DELETE",
    }
    );

    const data = await response.json();

    if (!response.ok) {
    throw new Error(data.message || "Failed to delete product");
    }

    await loadProducts();
    setSuccess("Product deleted successfully!");
} catch (err) {
    setError(err instanceof Error ? err.message : "Something went wrong");
} finally {
    setDeletingId(null);
}
};

// Add or update product
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
e.preventDefault();

setError("");
setSuccess("");
setSaving(true);

try {
    const productData = {
    ...formData,
    crossSection: Number(formData.crossSection),
    pricePerMetre: Number(formData.pricePerMetre),
    minCutLength: Number(formData.minCutLength),
    };

    const isEditing = editingId !== null;

    const response = await fetch(
    isEditing
        ? `http://localhost:5000/api/products/${editingId}`
        : "http://localhost:5000/api/products",
    {
        method: isEditing ? "PUT" : "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(productData),
    }
    );

    const data = await response.json();

    if (!response.ok) {
    throw new Error(
        data.message ||
        (isEditing ? "Failed to update product" : "Failed to add product")
    );
    }

    await loadProducts();

    resetForm();
    setShowForm(false);

    setSuccess(
    isEditing
        ? "Product updated successfully!"
        : "Product added successfully!"
    );
} catch (err) {
    setError(err instanceof Error ? err.message : "Something went wrong");
} finally {
    setSaving(false);
}
};

// Close form
const handleCloseForm = () => {
setShowForm(false);
resetForm();
setError("");
setSuccess("");
};

const activeCount = products.filter(
(p) => p.status.toLowerCase() === "active"
).length;
const inactiveCount = products.length - activeCount;
const avgPrice =
products.length > 0
    ? products.reduce((sum, p) => sum + Number(p.pricePerMetre || 0), 0) /
    products.length
    : 0;

return (
<div className="prd-root">
    <style>{styles}</style>

    {/* Hero Header */}
    <header className="prd-hero">
    <div>
        <h1>Products</h1>
        <p>Manage your cable products and pricing</p>
    </div>

    <div className="prd-hero-actions">
        <span className="prd-count-pill">
        Total Products: {products.length}
        </span>

        <button
        type="button"
        className="prd-toggle-btn"
        onClick={() => {
            if (showForm) {
            handleCloseForm();
            } else {
            resetForm();
            setShowForm(true);
            setError("");
            setSuccess("");
            }
        }}
        >
        {showForm ? "Close Form" : "+ Add Product"}
        </button>
    </div>
    </header>

    {/* Stat Cards */}
    <div className="prd-stats">
    <div className="prd-stat">
        <div
        className="prd-stat-icon"
        style={{ background: "#eef2ff", color: "#4f46e5" }}
        >
        📦
        </div>
        <div>
        <div className="prd-stat-label">Total Products</div>
        <div className="prd-stat-value">{products.length}</div>
        </div>
    </div>

    <div className="prd-stat">
        <div
        className="prd-stat-icon"
        style={{ background: "#ccfbf1", color: "#0d9488" }}
        >
        ✅
        </div>
        <div>
        <div className="prd-stat-label">Active</div>
        <div className="prd-stat-value">{activeCount}</div>
        </div>
    </div>

    <div className="prd-stat">
        <div
        className="prd-stat-icon"
        style={{ background: "#ffe4e6", color: "#e11d48" }}
        >
        ⛔
        </div>
        <div>
        <div className="prd-stat-label">Inactive</div>
        <div className="prd-stat-value">{inactiveCount}</div>
        </div>
    </div>

    <div className="prd-stat">
        <div
        className="prd-stat-icon"
        style={{ background: "#fef3c7", color: "#d97706" }}
        >
        🏷️
        </div>
        <div>
        <div className="prd-stat-label">Avg Price / Metre</div>
        <div className="prd-stat-value">
            LKR {avgPrice.toLocaleString(undefined, { maximumFractionDigits: 0 })}
        </div>
        </div>
    </div>
    </div>

    {/* Messages */}
    {success && <div className="prd-msg prd-msg-success">{success}</div>}
    {error && <div className="prd-msg prd-msg-error">{error}</div>}

    {/* Product Form */}
    {showForm && (
    <section className="prd-panel">
        <div className="prd-panel-title">
        <span className="prd-dot" />
        <h3>{editingId !== null ? "Edit Product" : "Add New Product"}</h3>
        </div>
        <p className="prd-panel-sub">
        {editingId !== null
            ? "Update the product information below"
            : "Enter the cable product details below"}
        </p>

        <form onSubmit={handleSubmit}>
        <div className="prd-form-grid">
            <div className="prd-field">
            <label>Product Code</label>
            <input
                name="code"
                placeholder="e.g. SC15R"
                value={formData.code}
                onChange={handleChange}
                required
            />
            </div>

            <div className="prd-field">
            <label>Product Name</label>
            <input
                name="name"
                placeholder="e.g. Single Core Cable"
                value={formData.name}
                onChange={handleChange}
                required
            />
            </div>

            <div className="prd-field">
            <label>Cores</label>
            <input
                name="cores"
                placeholder="e.g. 1 Core"
                value={formData.cores}
                onChange={handleChange}
                required
            />
            </div>

            <div className="prd-field">
            <label>Cross Section (mm²)</label>
            <input
                name="crossSection"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="e.g. 1.50"
                value={formData.crossSection}
                onChange={handleChange}
                required
            />
            </div>

            <div className="prd-field">
            <label>Colour</label>
            <input
                name="colour"
                placeholder="e.g. Red"
                value={formData.colour}
                onChange={handleChange}
                required
            />
            </div>

            <div className="prd-field">
            <label>Price Per Metre (LKR)</label>
            <input
                name="pricePerMetre"
                type="number"
                min="1"
                placeholder="e.g. 85"
                value={formData.pricePerMetre}
                onChange={handleChange}
                required
            />
            </div>

            <div className="prd-field">
            <label>Minimum Cut Length (m)</label>
            <input
                name="minCutLength"
                type="number"
                min="1"
                placeholder="e.g. 1"
                value={formData.minCutLength}
                onChange={handleChange}
                required
            />
            </div>
        </div>

        <div className="prd-actions">
            <button
            type="submit"
            className="prd-save"
            disabled={saving}
            >
            {saving
                ? "Saving..."
                : editingId !== null
                ? "Update Product"
                : "Save Product"}
            </button>

            <button
            type="button"
            className="prd-cancel"
            onClick={handleCloseForm}
            disabled={saving}
            >
            Cancel
            </button>
        </div>
        </form>
    </section>
    )}

    {/* All Products Table */}
    <section className="prd-panel">
    <div className="prd-panel-title">
        <span className="prd-dot" />
        <h3>All Products</h3>
    </div>
    <p className="prd-panel-sub">View and manage all available cable products</p>

    {loading ? (
        <p className="prd-loading">Loading products...</p>
    ) : (
        <div className="prd-table-wrap">
        <table className="prd-table">
            <thead>
            <tr>
                <th>ID</th>
                <th>Product Code</th>
                <th>Product Name</th>
                <th>Cores</th>
                <th>Cross Section</th>
                <th>Colour</th>
                <th>Price / Metre</th>
                <th>Min Cut Length</th>
                <th>Status</th>
                <th>Actions</th>
            </tr>
            </thead>
            <tbody>
            {products.length === 0 ? (
                <tr>
                <td colSpan={10} className="prd-empty">
                    No products found
                </td>
                </tr>
            ) : (
                products.map((product) => (
                <tr key={product.id}>
                    <td className="prd-id">#{product.id}</td>

                    <td>
                    <span className="prd-code">{product.code}</span>
                    </td>

                    <td className="prd-name">{product.name}</td>

                    <td className="prd-muted">{product.cores}</td>

                    <td>{String(product.crossSection)} mm²</td>

                    <td>
                    <span className="prd-colour">
                        <span
                        className="prd-swatch"
                        style={{ background: product.colour }}
                        />
                        {product.colour}
                    </span>
                    </td>

                    <td className="prd-price">
                    LKR {product.pricePerMetre}
                    </td>

                    <td>{product.minCutLength} m</td>

                    <td>
                    <span className={statusClass(product.status)}>
                        {product.status}
                    </span>
                    </td>

                    <td>
                    <button
                        type="button"
                        className="prd-btn-edit"
                        onClick={() => handleEdit(product)}
                        disabled={saving || deletingId !== null}
                    >
                        Edit
                    </button>
                    <button
                        type="button"
                        className="prd-btn-delete"
                        onClick={() => handleDelete(product.id)}
                        disabled={deletingId !== null || saving}
                    >
                        {deletingId === product.id ? "Deleting..." : "Delete"}
                    </button>
                    </td>
                </tr>
                ))
            )}
            </tbody>
        </table>
        </div>
    )}
    </section>
</div>
);
}

export default Products;