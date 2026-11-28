    import { useEffect, useState } from "react";
    import {
    getCustomers,
    createCustomer,
    updateCustomer,
    deleteCustomer,
    } from "../services/api";

    interface Customer {
    id: number;
    name: string;
    phone: string | null;
    email: string | null;
    type: "DEALER" | "CONTRACTOR" | "RETAIL";
    createdAt: string;
    }

    const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

    .cust-root {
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
    .cust-root * { box-sizing: border-box; }

    /* Header */
    .cust-hero {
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
    .cust-hero h1 {
    margin: 0 0 6px;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.02em;
    }
    .cust-hero p {
    margin: 0;
    opacity: 0.85;
    font-size: 15px;
    }
    .cust-add-btn {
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
    .cust-add-btn:hover { transform: translateY(-1px); }

    /* Stat cards */
    .cust-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin: 24px 0;
    }
    .cust-stat {
    background: var(--card);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    gap: 14px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .cust-stat:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
    }
    .cust-stat-icon {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 20px;
    flex-shrink: 0;
    }
    .cust-stat-label {
    font-size: 13px;
    color: var(--muted);
    font-weight: 500;
    }
    .cust-stat-value {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin-top: 2px;
    }

    /* Messages */
    .cust-msg {
    margin: 0 0 20px;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    }
    .cust-msg-error { background: var(--rose-soft); color: #be123c; }
    .cust-msg-success { background: var(--teal-soft); color: #0f766e; }

    /* Panels */
    .cust-panel {
    background: var(--card);
    border-radius: 20px;
    border: 1px solid var(--line);
    padding: 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .cust-panel-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 22px;
    }
    .cust-panel-title h2 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    }
    .cust-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4f46e5, #0d9488);
    }

    /* Form */
    .cust-form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 18px;
    }
    .cust-field label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    }
    .cust-field input,
    .cust-field select {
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
    .cust-field select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 38px;
    }
    .cust-field input:focus,
    .cust-field select:focus {
    border-color: var(--indigo);
    box-shadow: 0 0 0 4px var(--indigo-soft);
    }

    .cust-actions {
    margin-top: 22px;
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    }
    .cust-save {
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
    .cust-save:hover:not(:disabled) { transform: translateY(-1px); }
    .cust-save:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
    }
    .cust-cancel {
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
    .cust-cancel:hover:not(:disabled) { background: #f8fafc; }
    .cust-cancel:disabled { opacity: 0.5; cursor: not-allowed; }

    /* Table */
    .cust-table-wrap {
    overflow-x: auto;
    border-radius: 14px;
    border: 1px solid var(--line);
    }
    .cust-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    }
    .cust-table thead th {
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
    .cust-table tbody td {
    padding: 14px 18px;
    border-bottom: 1px solid #f1f5f9;
    color: var(--ink);
    white-space: nowrap;
    }
    .cust-table tbody tr:last-child td { border-bottom: none; }
    .cust-table tbody tr:hover td { background: #fafbff; }
    .cust-id {
    font-weight: 700;
    color: var(--indigo);
    }
    .cust-name {
    font-weight: 600;
    }
    .cust-muted {
    color: var(--muted);
    }
    .cust-chip {
    display: inline-flex;
    align-items: center;
    padding: 5px 12px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.02em;
    }
    .cust-chip-dealer { background: var(--indigo-soft); color: var(--indigo); }
    .cust-chip-contractor { background: var(--teal-soft); color: var(--teal); }
    .cust-chip-retail { background: var(--amber-soft); color: var(--amber); }

    .cust-btn-edit,
    .cust-btn-delete {
    padding: 7px 14px;
    border-radius: 9px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background 0.2s, transform 0.15s;
    }
    .cust-btn-edit {
    background: var(--indigo-soft);
    color: var(--indigo);
    margin-right: 8px;
    }
    .cust-btn-edit:hover { background: #e0e7ff; transform: translateY(-1px); }
    .cust-btn-delete {
    background: var(--rose-soft);
    color: #be123c;
    }
    .cust-btn-delete:hover { background: #fecdd3; transform: translateY(-1px); }

    .cust-empty {
    text-align: center;
    padding: 36px !important;
    color: var(--muted);
    }
    .cust-loading {
    color: var(--muted);
    font-size: 14px;
    padding: 12px 0;
    }

    @media (max-width: 640px) {
    .cust-root { padding: 16px; }
    .cust-hero h1 { font-size: 22px; }
    .cust-panel { padding: 20px; }
    }
    `;

    const typeClass = (type: Customer["type"]) => {
    switch (type) {
        case "DEALER":
        return "cust-chip cust-chip-dealer";
        case "CONTRACTOR":
        return "cust-chip cust-chip-contractor";
        default:
        return "cust-chip cust-chip-retail";
    }
    };

    function Customers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [type, setType] = useState<Customer["type"]>("RETAIL");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadCustomers = async () => {
        try {
        setLoading(true);
        setError("");
        const data = await getCustomers();
        setCustomers(data);
        } catch (err: any) {
        setError(err.message || "Failed to load customers");
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        loadCustomers();
    }, []);

    const resetForm = () => {
        setName("");
        setPhone("");
        setEmail("");
        setType("RETAIL");
        setEditingId(null);
        setShowForm(false);
    };

    const handleEdit = (customer: Customer) => {
        setName(customer.name);
        setPhone(customer.phone || "");
        setEmail(customer.email || "");
        setType(customer.type);
        setEditingId(customer.id);
        setShowForm(true);
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
        setError("Customer name is required");
        return;
        }

        try {
        setSaving(true);
        setError("");
        setSuccess("");

        const customerData = {
            name: name.trim(),
            phone: phone.trim() || null,
            email: email.trim() || null,
            type,
        };

        if (editingId !== null) {
            await updateCustomer(editingId, customerData);
            setSuccess("Customer updated successfully");
        } else {
            await createCustomer(customerData);
            setSuccess("Customer added successfully");
        }

        resetForm();
        await loadCustomers();
        } catch (err: any) {
        setError(err.message || "Failed to save customer");
        } finally {
        setSaving(false);
        }
    };

    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
        "Are you sure you want to delete this customer?"
        );

        if (!confirmed) return;

        try {
        setError("");
        setSuccess("");

        await deleteCustomer(id);

        setSuccess("Customer deleted successfully");
        await loadCustomers();
        } catch (err: any) {
        setError(err.message || "Failed to delete customer");
        }
    };

    const dealerCount = customers.filter((c) => c.type === "DEALER").length;
    const contractorCount = customers.filter((c) => c.type === "CONTRACTOR").length;
    const retailCount = customers.filter((c) => c.type === "RETAIL").length;

    return (
        <div className="cust-root">
        <style>{styles}</style>

        {/* Hero Header */}
        <header className="cust-hero">
            <div>
            <h1>Customers Management</h1>
            <p>Manage your customers and customer details.</p>
            </div>

            <button
            className="cust-add-btn"
            onClick={() => {
                resetForm();
                setShowForm(true);
                setError("");
                setSuccess("");
            }}
            >
            + Add Customer
            </button>
        </header>

        {/* Stat Cards */}
        <div className="cust-stats">
            <div className="cust-stat">
            <div
                className="cust-stat-icon"
                style={{ background: "#eef2ff", color: "#4f46e5" }}
            >
                👥
            </div>
            <div>
                <div className="cust-stat-label">Total Customers</div>
                <div className="cust-stat-value">{customers.length}</div>
            </div>
            </div>

            <div className="cust-stat">
            <div
                className="cust-stat-icon"
                style={{ background: "#eef2ff", color: "#4f46e5" }}
            >
                🏪
            </div>
            <div>
                <div className="cust-stat-label">Dealers</div>
                <div className="cust-stat-value">{dealerCount}</div>
            </div>
            </div>

            <div className="cust-stat">
            <div
                className="cust-stat-icon"
                style={{ background: "#ccfbf1", color: "#0d9488" }}
            >
                🛠️
            </div>
            <div>
                <div className="cust-stat-label">Contractors</div>
                <div className="cust-stat-value">{contractorCount}</div>
            </div>
            </div>

            <div className="cust-stat">
            <div
                className="cust-stat-icon"
                style={{ background: "#fef3c7", color: "#d97706" }}
            >
                🛒
            </div>
            <div>
                <div className="cust-stat-label">Retail</div>
                <div className="cust-stat-value">{retailCount}</div>
            </div>
            </div>
        </div>

        {error && <div className="cust-msg cust-msg-error">{error}</div>}
        {success && <div className="cust-msg cust-msg-success">{success}</div>}

        {/* Add / Edit Form */}
        {showForm && (
            <section className="cust-panel">
            <div className="cust-panel-title">
                <span className="cust-dot" />
                <h2>{editingId ? "Edit Customer" : "Add New Customer"}</h2>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="cust-form-grid">
                <div className="cust-field">
                    <label>Customer Name</label>
                    <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter customer name"
                    required
                    />
                </div>

                <div className="cust-field">
                    <label>Phone Number</label>
                    <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    />
                </div>

                <div className="cust-field">
                    <label>Email Address</label>
                    <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    />
                </div>

                <div className="cust-field">
                    <label>Customer Type</label>
                    <select
                    value={type}
                    onChange={(e) =>
                        setType(e.target.value as Customer["type"])
                    }
                    >
                    <option value="DEALER">Dealer</option>
                    <option value="CONTRACTOR">Contractor</option>
                    <option value="RETAIL">Retail</option>
                    </select>
                </div>
                </div>

                <div className="cust-actions">
                <button type="submit" className="cust-save" disabled={saving}>
                    {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Customer"
                    : "Save Customer"}
                </button>

                <button
                    type="button"
                    className="cust-cancel"
                    onClick={resetForm}
                    disabled={saving}
                >
                    Cancel
                </button>
                </div>
            </form>
            </section>
        )}

        {/* Customer List */}
        <section className="cust-panel">
            <div className="cust-panel-title">
            <span className="cust-dot" />
            <h2>Customer List</h2>
            </div>

            {loading ? (
            <p className="cust-loading">Loading customers...</p>
            ) : customers.length === 0 ? (
            <p className="cust-loading">No customers found.</p>
            ) : (
            <div className="cust-table-wrap">
                <table className="cust-table">
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>Customer Name</th>
                    <th>Phone Number</th>
                    <th>Email Address</th>
                    <th>Customer Type</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map((customer) => (
                    <tr key={customer.id}>
                        <td className="cust-id">#{customer.id}</td>
                        <td className="cust-name">{customer.name}</td>
                        <td className={customer.phone ? "" : "cust-muted"}>
                        {customer.phone || "-"}
                        </td>
                        <td className={customer.email ? "" : "cust-muted"}>
                        {customer.email || "-"}
                        </td>
                        <td>
                        <span className={typeClass(customer.type)}>
                            {customer.type}
                        </span>
                        </td>
                        <td className="cust-muted">
                        {new Date(customer.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                        <button
                            className="cust-btn-edit"
                            onClick={() => handleEdit(customer)}
                        >
                            Edit
                        </button>
                        <button
                            className="cust-btn-delete"
                            onClick={() => handleDelete(customer.id)}
                        >
                            Delete
                        </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
                </table>
            </div>
            )}
        </section>
        </div>
    );
    }

    export default Customers;