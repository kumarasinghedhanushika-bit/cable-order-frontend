    import { useEffect, useState } from "react";

    const API_URL = "http://localhost:5000/api";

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
    status: string;
    customer?: {
        name: string;
    };
    lines: OrderLine[];
    }

    interface Drum {
    id: number;
    lotNumber: string;
    productId: number;
    remainingMetres: number;
    }

    interface Allocation {
    id: number;
    orderLineId: number;
    drumId: number;
    cutMetres: number;
    leftoverMetres: number;
    orderLine?: OrderLine;
    drum?: Drum;
    }

    const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

    .alloc-root {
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

    .alloc-root * { box-sizing: border-box; }

    /* Header */
    .alloc-hero {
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
    .alloc-hero h1 {
    margin: 0 0 6px;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.02em;
    }
    .alloc-hero p {
    margin: 0;
    opacity: 0.85;
    font-size: 15px;
    }
    .alloc-badge-total {
    background: rgba(255, 255, 255, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.35);
    backdrop-filter: blur(6px);
    padding: 10px 18px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 14px;
    white-space: nowrap;
    }

    /* Stat cards */
    .alloc-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin: 24px 0;
    }
    .alloc-stat {
    background: var(--card);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    gap: 14px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .alloc-stat:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
    }
    .alloc-stat-icon {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 20px;
    flex-shrink: 0;
    }
    .alloc-stat-label {
    font-size: 13px;
    color: var(--muted);
    font-weight: 500;
    }
    .alloc-stat-value {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin-top: 2px;
    }

    /* Panels */
    .alloc-panel {
    background: var(--card);
    border-radius: 20px;
    border: 1px solid var(--line);
    padding: 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .alloc-panel-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 22px;
    }
    .alloc-panel-title h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    }
    .alloc-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4f46e5, #0d9488);
    }

    /* Form */
    .alloc-form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 18px;
    }
    .alloc-field label {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
    margin-bottom: 8px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    }
    .alloc-field select {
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
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpath d='M1 1l5 5 5-5'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    padding-right: 38px;
    }
    .alloc-field select:focus {
    border-color: var(--indigo);
    box-shadow: 0 0 0 4px var(--indigo-soft);
    }
    .alloc-field select:disabled {
    background-color: #f8fafc;
    color: #94a3b8;
    cursor: not-allowed;
    }

    .alloc-info {
    margin: 18px 0 0;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    align-items: center;
    font-size: 14px;
    color: var(--muted);
    }
    .alloc-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 13px;
    }
    .alloc-chip-indigo { background: var(--indigo-soft); color: var(--indigo); }
    .alloc-chip-teal { background: var(--teal-soft); color: var(--teal); }
    .alloc-chip-amber { background: var(--amber-soft); color: var(--amber); }
    .alloc-chip-rose { background: var(--rose-soft); color: var(--rose); }

    .alloc-submit {
    margin-top: 22px;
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
    .alloc-submit:hover:not(:disabled) { transform: translateY(-1px); }
    .alloc-submit:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
    }

    /* Messages */
    .alloc-msg {
    margin: 18px 0 0;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    }
    .alloc-msg-error { background: var(--rose-soft); color: #be123c; }
    .alloc-msg-success { background: var(--teal-soft); color: #0f766e; }

    /* Table */
    .alloc-table-wrap {
    overflow-x: auto;
    border-radius: 14px;
    border: 1px solid var(--line);
    }
    .alloc-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    }
    .alloc-table thead th {
    background: #f8fafc;
    text-align: left;
    padding: 14px 18px;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
    border-bottom: 1px solid var(--line);
    }
    .alloc-table tbody td {
    padding: 14px 18px;
    border-bottom: 1px solid #f1f5f9;
    color: var(--ink);
    }
    .alloc-table tbody tr:last-child td { border-bottom: none; }
    .alloc-table tbody tr:hover td { background: #fafbff; }
    .alloc-id {
    font-weight: 700;
    color: var(--indigo);
    }
    .alloc-lot {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 8px;
    background: linear-gradient(120deg, #eef2ff, #ccfbf1);
    font-weight: 600;
    font-size: 13px;
    }
    .alloc-empty {
    text-align: center;
    padding: 36px !important;
    color: var(--muted);
    }
    .alloc-loading {
    color: var(--muted);
    font-size: 14px;
    padding: 12px 0;
    }

    @media (max-width: 640px) {
    .alloc-root { padding: 16px; }
    .alloc-hero h1 { font-size: 22px; }
    .alloc-panel { padding: 20px; }
    }
    `;

    function Allocations() {
    const [allocations, setAllocations] = useState<Allocation[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [drums, setDrums] = useState<Drum[]>([]);

    const [selectedOrderLine, setSelectedOrderLine] = useState("");
    const [selectedDrum, setSelectedDrum] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadData = async () => {
        try {
        setLoading(true);
        setError("");

        const [allocationRes, orderRes, drumRes] = await Promise.all([
            fetch(`${API_URL}/allocations`),
            fetch(`${API_URL}/orders`),
            fetch(`${API_URL}/drums`),
        ]);

        if (!allocationRes.ok || !orderRes.ok || !drumRes.ok) {
            throw new Error("Failed to load allocation data");
        }

        const allocationData = await allocationRes.json();
        const orderData = await orderRes.json();
        const drumData = await drumRes.json();

        setAllocations(allocationData);
        setOrders(orderData);
        setDrums(drumData);
        } catch (err) {
        setError(
            err instanceof Error ? err.message : "Unable to load allocation data."
        );
        } finally {
        setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const allOrderLines = orders.flatMap((order) =>
        (order.lines || []).map((line) => ({
        ...line,
        orderNumber: order.orderNumber,
        customerName: order.customer?.name || "Unknown Customer",
        orderStatus: order.status,
        }))
    );

    const availableOrderLines = allOrderLines.filter(
        (line) =>
        line.orderStatus === "PLACED" &&
        !allocations.some((allocation) => allocation.orderLineId === line.id)
    );

    const selectedLine = allOrderLines.find(
        (line) => line.id === Number(selectedOrderLine)
    );

    const availableDrums = selectedLine
        ? drums.filter(
            (drum) =>
            drum.productId === selectedLine.productId &&
            drum.remainingMetres >= selectedLine.lengthMetres
        )
        : [];

    const totalCutMetres = allocations.reduce(
        (sum, a) => sum + (a.cutMetres || 0),
        0
    );

    const handleAllocation = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!selectedOrderLine || !selectedDrum) {
        setError("Please select an order line and a drum.");
        return;
        }

        try {
        setSaving(true);

        const response = await fetch(`${API_URL}/allocations`, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            },
            body: JSON.stringify({
            orderLineId: Number(selectedOrderLine),
            drumId: Number(selectedDrum),
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to create allocation");
        }

        setSuccess("Cable allocated successfully!");
        setSelectedOrderLine("");
        setSelectedDrum("");

        await loadData();
        } catch (err) {
        setError(
            err instanceof Error ? err.message : "Unable to create allocation."
        );
        } finally {
        setSaving(false);
        }
    };

    return (
        <div className="alloc-root">
        <style>{styles}</style>

        {/* Hero Header */}
        <header className="alloc-hero">
            <div>
            <h1>Allocations Management</h1>
            <p>Allocate cable drums to customer orders.</p>
            </div>
            <span className="alloc-badge-total">
            {allocations.length} Total Allocations
            </span>
        </header>

        {/* Stat Cards */}
        <div className="alloc-stats">
            <div className="alloc-stat">
            <div
                className="alloc-stat-icon"
                style={{ background: "#eef2ff", color: "#4f46e5" }}
            >
                📋
            </div>
            <div>
                <div className="alloc-stat-label">Allocations</div>
                <div className="alloc-stat-value">{allocations.length}</div>
            </div>
            </div>

            <div className="alloc-stat">
            <div
                className="alloc-stat-icon"
                style={{ background: "#fef3c7", color: "#d97706" }}
            >
                ⏳
            </div>
            <div>
                <div className="alloc-stat-label">Pending Lines</div>
                <div className="alloc-stat-value">{availableOrderLines.length}</div>
            </div>
            </div>

            <div className="alloc-stat">
            <div
                className="alloc-stat-icon"
                style={{ background: "#ccfbf1", color: "#0d9488" }}
            >
                🧵
            </div>
            <div>
                <div className="alloc-stat-label">Drums in Stock</div>
                <div className="alloc-stat-value">{drums.length}</div>
            </div>
            </div>

            <div className="alloc-stat">
            <div
                className="alloc-stat-icon"
                style={{ background: "#ffe4e6", color: "#e11d48" }}
            >
                📏
            </div>
            <div>
                <div className="alloc-stat-label">Total Cut Metres</div>
                <div className="alloc-stat-value">{totalCutMetres} m</div>
            </div>
            </div>
        </div>

        {/* Create Allocation */}
        <section className="alloc-panel">
            <div className="alloc-panel-title">
            <span className="alloc-dot" />
            <h3>Create New Allocation</h3>
            </div>

            <form onSubmit={handleAllocation}>
            <div className="alloc-form-grid">
                <div className="alloc-field">
                <label>Order Line</label>
                <select
                    value={selectedOrderLine}
                    onChange={(e) => {
                    setSelectedOrderLine(e.target.value);
                    setSelectedDrum("");
                    }}
                    required
                >
                    <option value="">Select Order Line</option>
                    {availableOrderLines.map((line) => (
                    <option key={line.id} value={line.id}>
                        {line.orderNumber} · {line.customerName} · Product{" "}
                        {line.productId} · {line.lengthMetres} m
                    </option>
                    ))}
                </select>
                </div>

                <div className="alloc-field">
                <label>Available Drum</label>
                <select
                    value={selectedDrum}
                    onChange={(e) => setSelectedDrum(e.target.value)}
                    required
                    disabled={!selectedOrderLine}
                >
                    <option value="">Select Drum</option>
                    {availableDrums.map((drum) => (
                    <option key={drum.id} value={drum.id}>
                        {drum.lotNumber} · {drum.remainingMetres} m available
                    </option>
                    ))}
                </select>
                </div>
            </div>

            <div className="alloc-info">
                {selectedLine && (
                <span className="alloc-chip alloc-chip-indigo">
                    Required: {selectedLine.lengthMetres} m
                </span>
                )}
                {selectedOrderLine && availableDrums.length === 0 && (
                <span className="alloc-chip alloc-chip-rose">
                    No suitable drum with enough remaining metres
                </span>
                )}
            </div>

            <button
                type="submit"
                className="alloc-submit"
                disabled={saving || !selectedDrum}
            >
                {saving ? "Allocating..." : "Allocate Cable"}
            </button>
            </form>

            {error && <p className="alloc-msg alloc-msg-error">{error}</p>}
            {success && <p className="alloc-msg alloc-msg-success">{success}</p>}
        </section>

        {/* All Allocations */}
        <section className="alloc-panel">
            <div className="alloc-panel-title">
            <span className="alloc-dot" />
            <h3>All Allocations</h3>
            </div>

            {loading ? (
            <p className="alloc-loading">Loading allocations...</p>
            ) : (
            <div className="alloc-table-wrap">
                <table className="alloc-table">
                <thead>
                    <tr>
                    <th>Allocation ID</th>
                    <th>Order Line ID</th>
                    <th>Drum</th>
                    <th>Cut Length</th>
                    <th>Leftover Length</th>
                    </tr>
                </thead>
                <tbody>
                    {allocations.length === 0 ? (
                    <tr>
                        <td colSpan={5} className="alloc-empty">
                        No allocations found
                        </td>
                    </tr>
                    ) : (
                    allocations.map((allocation) => (
                        <tr key={allocation.id}>
                        <td className="alloc-id">#{allocation.id}</td>
                        <td>{allocation.orderLineId}</td>
                        <td>
                            <span className="alloc-lot">
                            {allocation.drum?.lotNumber || allocation.drumId}
                            </span>
                        </td>
                        <td>
                            <span className="alloc-chip alloc-chip-teal">
                            {allocation.cutMetres} m
                            </span>
                        </td>
                        <td>
                            <span className="alloc-chip alloc-chip-amber">
                            {allocation.leftoverMetres} m
                            </span>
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

    export default Allocations;