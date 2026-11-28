    import { useEffect, useState } from "react";
    import {
    getDrums,
    getProducts,
    createDrum,
    updateDrum,
    deleteDrum,
    } from "../services/api";

    interface Product {
    id: number;
    name: string;
    code: string;
    }

    interface Drum {
    id: number;
    lotNumber: string;
    productId: number;
    originalMetres: number;
    remainingMetres: number;
    receivedDate: string;
    }

    const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

    .drum-root {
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
    .drum-root * { box-sizing: border-box; }

    /* Header */
    .drum-hero {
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
    .drum-hero h1 {
    margin: 0 0 6px;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.02em;
    }
    .drum-hero p {
    margin: 0;
    opacity: 0.85;
    font-size: 15px;
    }
    .drum-hero-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    }
    .drum-count-pill {
    background: rgba(255, 255, 255, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.35);
    padding: 10px 18px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 14px;
    white-space: nowrap;
    }
    .drum-toggle-btn {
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
    .drum-toggle-btn:hover { transform: translateY(-1px); }

    /* Stat cards */
    .drum-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin: 24px 0;
    }
    .drum-stat {
    background: var(--card);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    gap: 14px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .drum-stat:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
    }
    .drum-stat-icon {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 20px;
    flex-shrink: 0;
    }
    .drum-stat-label {
    font-size: 13px;
    color: var(--muted);
    font-weight: 500;
    }
    .drum-stat-value {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin-top: 2px;
    }

    /* Messages */
    .drum-msg {
    margin: 0 0 20px;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    }
    .drum-msg-error { background: var(--rose-soft); color: #be123c; }
    .drum-msg-success { background: var(--teal-soft); color: #0f766e; }

    /* Panels */
    .drum-panel {
    background: var(--card);
    border-radius: 20px;
    border: 1px solid var(--line);
    padding: 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .drum-panel-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 6px;
    }
    .drum-panel-title h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    }
    .drum-panel-sub {
    margin: 0 0 22px 20px;
    font-size: 13px;
    color: var(--muted);
    }
    .drum-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4f46e5, #0d9488);
    flex-shrink: 0;
    }

    /* Form */
    .drum-form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 18px;
    }
    .drum-field label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    }
    .drum-field input,
    .drum-field select {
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
    .drum-field select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 38px;
    }
    .drum-field input:focus,
    .drum-field select:focus {
    border-color: var(--indigo);
    box-shadow: 0 0 0 4px var(--indigo-soft);
    }

    .drum-actions {
    margin-top: 22px;
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    }
    .drum-save {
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
    .drum-save:hover:not(:disabled) { transform: translateY(-1px); }
    .drum-save:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
    }
    .drum-cancel {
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
    .drum-cancel:hover:not(:disabled) { background: #f8fafc; }
    .drum-cancel:disabled { opacity: 0.5; cursor: not-allowed; }

    /* Table */
    .drum-table-wrap {
    overflow-x: auto;
    border-radius: 14px;
    border: 1px solid var(--line);
    }
    .drum-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    }
    .drum-table thead th {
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
    .drum-table tbody td {
    padding: 14px 18px;
    border-bottom: 1px solid #f1f5f9;
    color: var(--ink);
    white-space: nowrap;
    vertical-align: middle;
    }
    .drum-table tbody tr:last-child td { border-bottom: none; }
    .drum-table tbody tr:hover td { background: #fafbff; }

    .drum-id {
    font-weight: 700;
    color: var(--indigo);
    }
    .drum-lot {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 8px;
    background: linear-gradient(120deg, #eef2ff, #ccfbf1);
    font-weight: 600;
    font-size: 13px;
    }
    .drum-product {
    font-weight: 500;
    }
    .drum-chip {
    display: inline-flex;
    align-items: center;
    padding: 5px 12px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 12px;
    }
    .drum-chip-indigo { background: var(--indigo-soft); color: var(--indigo); }
    .drum-chip-teal { background: var(--teal-soft); color: var(--teal); }
    .drum-chip-amber { background: var(--amber-soft); color: var(--amber); }
    .drum-chip-rose { background: var(--rose-soft); color: #be123c; }
    .drum-muted { color: var(--muted); }

    /* Remaining length progress */
    .drum-progress {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 170px;
    }
    .drum-progress-track {
    flex: 1;
    height: 8px;
    border-radius: 999px;
    background: #e2e8f0;
    overflow: hidden;
    }
    .drum-progress-fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #4f46e5, #0d9488);
    transition: width 0.4s ease;
    }
    .drum-progress-text {
    font-size: 13px;
    font-weight: 600;
    min-width: 52px;
    text-align: right;
    }

    .drum-btn-edit,
    .drum-btn-delete {
    padding: 7px 14px;
    border-radius: 9px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid transparent;
    transition: background 0.2s, transform 0.15s;
    }
    .drum-btn-edit {
    background: var(--indigo-soft);
    color: var(--indigo);
    margin-right: 8px;
    }
    .drum-btn-edit:hover:not(:disabled) { background: #e0e7ff; transform: translateY(-1px); }
    .drum-btn-delete {
    background: var(--rose-soft);
    color: #be123c;
    }
    .drum-btn-delete:hover:not(:disabled) { background: #fecdd3; transform: translateY(-1px); }
    .drum-btn-edit:disabled,
    .drum-btn-delete:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    }

    .drum-empty {
    text-align: center;
    padding: 36px !important;
    color: var(--muted);
    }
    .drum-loading {
    color: var(--muted);
    font-size: 14px;
    padding: 12px 0;
    }

    @media (max-width: 640px) {
    .drum-root { padding: 16px; }
    .drum-hero h1 { font-size: 22px; }
    .drum-panel { padding: 20px; }
    }
    `;

    const getRemainingClass = (remaining: number, original: number) => {
    const ratio = original > 0 ? remaining / original : 0;
    if (remaining <= 0) return "drum-chip drum-chip-rose";
    if (ratio < 0.25) return "drum-chip drum-chip-amber";
    return "drum-chip drum-chip-teal";
    };

    const getRemainingPercent = (remaining: number, original: number) => {
    if (original <= 0) return 0;
    return Math.max(0, Math.min(100, (remaining / original) * 100));
    };

    function Drums() {
    const [drums, setDrums] = useState<Drum[]>([]);
    const [products, setProducts] = useState<Product[]>([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        lotNumber: "",
        productId: "",
        originalMetres: "",
        receivedDate: new Date().toISOString().slice(0, 10),
    });

    // Load drums and products
    const loadData = async () => {
        try {
        setError("");

        const [drumData, productData] = await Promise.all([
            getDrums(),
            getProducts(),
        ]);

        setDrums(drumData);
        setProducts(productData);
        } catch {
        setError("Unable to load drums or products.");
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // Handle input changes
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFormData((previous) => ({
        ...previous,
        [e.target.name]: e.target.value,
        }));
    };

    // Reset form
    const resetForm = () => {
        setFormData({
        lotNumber: "",
        productId: "",
        originalMetres: "",
        receivedDate: new Date().toISOString().slice(0, 10),
        });

        setEditingId(null);
    };

    // Open form for editing
    const handleEdit = (drum: Drum) => {
        setEditingId(drum.id);

        setFormData({
        lotNumber: drum.lotNumber,
        productId: String(drum.productId),
        originalMetres: String(drum.originalMetres),
        receivedDate: String(drum.receivedDate).slice(0, 10),
        });

        setShowForm(true);
        setError("");
        setSuccess("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Add or update drum
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setSaving(true);

        try {
        const originalMetres = Number(formData.originalMetres);

        const drumData = {
            lotNumber: formData.lotNumber.trim(),
            productId: Number(formData.productId),
            originalMetres,
            remainingMetres: originalMetres,
            receivedDate: new Date(
            `${formData.receivedDate}T00:00:00`
            ).toISOString(),
        };

        if (editingId !== null) {
            await updateDrum(editingId, drumData);
        } else {
            await createDrum(drumData);
        }

        await loadData();

        resetForm();
        setShowForm(false);

        setSuccess(
            editingId !== null
            ? "Drum updated successfully!"
            : "Drum added successfully!"
        );
        } catch (err) {
        setError(
            err instanceof Error ? err.message : "Something went wrong"
        );
        } finally {
        setSaving(false);
        }
    };

    // Delete drum
    const handleDelete = async (id: number) => {
        const confirmed = window.confirm(
        "Are you sure you want to delete this drum?"
        );

        if (!confirmed) return;

        try {
        setDeletingId(id);
        setError("");
        setSuccess("");

        await deleteDrum(id);

        await loadData();

        setSuccess("Drum deleted successfully!");
        } catch (err) {
        setError(
            err instanceof Error ? err.message : "Failed to delete drum"
        );
        } finally {
        setDeletingId(null);
        }
    };

    // Close form
    const handleCloseForm = () => {
        setShowForm(false);
        resetForm();
        setError("");
        setSuccess("");
    };

    // Get product name
    const getProductName = (productId: number) => {
        const product = products.find((item) => item.id === productId);

        return product
        ? `${product.name} (${product.code})`
        : `Product #${productId}`;
    };

    const totalOriginal = drums.reduce((sum, d) => sum + (d.originalMetres || 0), 0);
    const totalRemaining = drums.reduce((sum, d) => sum + (d.remainingMetres || 0), 0);

    return (
        <div className="drum-root">
        <style>{styles}</style>

        {/* Hero Header */}
        <header className="drum-hero">
            <div>
            <h1>Drums</h1>
            <p>Manage cable drums and available cable lengths</p>
            </div>

            <div className="drum-hero-actions">
            <span className="drum-count-pill">Total Drums: {drums.length}</span>

            <button
                type="button"
                className="drum-toggle-btn"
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
                {showForm ? "Close Form" : "+ Add Drum"}
            </button>
            </div>
        </header>

        {/* Stat Cards */}
        <div className="drum-stats">
            <div className="drum-stat">
            <div
                className="drum-stat-icon"
                style={{ background: "#eef2ff", color: "#4f46e5" }}
            >
                🧵
            </div>
            <div>
                <div className="drum-stat-label">Total Drums</div>
                <div className="drum-stat-value">{drums.length}</div>
            </div>
            </div>

            <div className="drum-stat">
            <div
                className="drum-stat-icon"
                style={{ background: "#fef3c7", color: "#d97706" }}
            >
                📏
            </div>
            <div>
                <div className="drum-stat-label">Original Metres</div>
                <div className="drum-stat-value">{totalOriginal} m</div>
            </div>
            </div>

            <div className="drum-stat">
            <div
                className="drum-stat-icon"
                style={{ background: "#ccfbf1", color: "#0d9488" }}
            >
                ✅
            </div>
            <div>
                <div className="drum-stat-label">Remaining Metres</div>
                <div className="drum-stat-value">{totalRemaining} m</div>
            </div>
            </div>
        </div>

        {/* Messages */}
        {success && <div className="drum-msg drum-msg-success">{success}</div>}
        {error && <div className="drum-msg drum-msg-error">{error}</div>}

        {/* Add / Edit Form */}
        {showForm && (
            <section className="drum-panel">
            <div className="drum-panel-title">
                <span className="drum-dot" />
                <h3>{editingId !== null ? "Edit Drum" : "Add New Drum"}</h3>
            </div>
            <p className="drum-panel-sub">Enter the cable drum details below</p>

            <form onSubmit={handleSubmit}>
                <div className="drum-form-grid">
                <div className="drum-field">
                    <label>Drum / Lot Number</label>
                    <input
                    name="lotNumber"
                    value={formData.lotNumber}
                    onChange={handleChange}
                    placeholder="e.g. L-1001"
                    required
                    />
                </div>

                <div className="drum-field">
                    <label>Select Product</label>
                    <select
                    name="productId"
                    value={formData.productId}
                    onChange={handleChange}
                    required
                    >
                    <option value="">Select a product</option>
                    {products.map((product) => (
                        <option key={product.id} value={product.id}>
                        {product.name} ({product.code})
                        </option>
                    ))}
                    </select>
                </div>

                <div className="drum-field">
                    <label>Original Cable Length (Metres)</label>
                    <input
                    type="number"
                    name="originalMetres"
                    min="1"
                    step="1"
                    value={formData.originalMetres}
                    onChange={handleChange}
                    placeholder="e.g. 500"
                    required
                    />
                </div>

                <div className="drum-field">
                    <label>Received Date</label>
                    <input
                    type="date"
                    name="receivedDate"
                    value={formData.receivedDate}
                    onChange={handleChange}
                    required
                    />
                </div>
                </div>

                <div className="drum-actions">
                <button
                    type="submit"
                    className="drum-save"
                    disabled={saving || products.length === 0}
                >
                    {saving
                    ? "Saving..."
                    : editingId !== null
                    ? "Update Drum"
                    : "Save Drum"}
                </button>

                <button
                    type="button"
                    className="drum-cancel"
                    onClick={handleCloseForm}
                    disabled={saving}
                >
                    Cancel
                </button>
                </div>
            </form>
            </section>
        )}

        {/* Drums Table */}
        <section className="drum-panel">
            <div className="drum-panel-title">
            <span className="drum-dot" />
            <h3>All Drums</h3>
            </div>
            <p className="drum-panel-sub">View and manage all cable drums</p>

            {loading ? (
            <p className="drum-loading">Loading drums...</p>
            ) : (
            <div className="drum-table-wrap">
                <table className="drum-table">
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>Drum Number</th>
                    <th>Product</th>
                    <th>Original Length</th>
                    <th>Remaining Length</th>
                    <th>Received Date</th>
                    <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {drums.length === 0 ? (
                    <tr>
                        <td colSpan={7} className="drum-empty">
                        No drums found
                        </td>
                    </tr>
                    ) : (
                    drums.map((drum) => {
                        const percent = getRemainingPercent(
                        drum.remainingMetres,
                        drum.originalMetres
                        );

                        return (
                        <tr key={drum.id}>
                            <td className="drum-id">#{drum.id}</td>

                            <td>
                            <span className="drum-lot">{drum.lotNumber}</span>
                            </td>

                            <td className="drum-product">
                            {getProductName(drum.productId)}
                            </td>

                            <td>
                            <span className="drum-chip drum-chip-indigo">
                                {drum.originalMetres} m
                            </span>
                            </td>

                            <td>
                            <div className="drum-progress">
                                <div className="drum-progress-track">
                                <div
                                    className="drum-progress-fill"
                                    style={{ width: `${percent}%` }}
                                />
                                </div>
                                <span
                                className={getRemainingClass(
                                    drum.remainingMetres,
                                    drum.originalMetres
                                )}
                                >
                                {drum.remainingMetres} m
                                </span>
                            </div>
                            </td>

                            <td className="drum-muted">
                            {new Date(drum.receivedDate).toLocaleDateString()}
                            </td>

                            <td>
                            <button
                                type="button"
                                className="drum-btn-edit"
                                onClick={() => handleEdit(drum)}
                                disabled={saving || deletingId !== null}
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                className="drum-btn-delete"
                                onClick={() => handleDelete(drum.id)}
                                disabled={saving || deletingId !== null}
                            >
                                {deletingId === drum.id ? "Deleting..." : "Delete"}
                            </button>
                            </td>
                        </tr>
                        );
                    })
                    )}
                </tbody>
                </table>
            </div>
            )}
        </section>
        </div>
    );
    }

    export default Drums;