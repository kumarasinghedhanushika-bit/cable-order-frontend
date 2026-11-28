import { useEffect, useState } from "react";
import { getStock } from "../services/api";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

.stk-root {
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
.stk-root * { box-sizing: border-box; }

/* Header */
.stk-hero {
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
.stk-hero h1 {
margin: 0 0 6px;
font-size: 28px;
font-weight: 800;
letter-spacing: -0.02em;
}
.stk-hero p {
margin: 0;
opacity: 0.85;
font-size: 15px;
}
.stk-count-pill {
background: rgba(255, 255, 255, 0.18);
border: 1px solid rgba(255, 255, 255, 0.35);
padding: 10px 18px;
border-radius: 999px;
font-weight: 600;
font-size: 14px;
white-space: nowrap;
}

/* Stat cards */
.stk-stats {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
gap: 16px;
margin: 24px 0;
}
.stk-stat {
background: var(--card);
border-radius: 16px;
padding: 20px;
border: 1px solid var(--line);
display: flex;
align-items: center;
gap: 14px;
transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.stk-stat:hover {
transform: translateY(-2px);
box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
}
.stk-stat-icon {
width: 46px;
height: 46px;
border-radius: 14px;
display: grid;
place-items: center;
font-size: 20px;
flex-shrink: 0;
}
.stk-stat-label {
font-size: 13px;
color: var(--muted);
font-weight: 500;
}
.stk-stat-value {
font-size: 24px;
font-weight: 700;
letter-spacing: -0.02em;
margin-top: 2px;
}

/* Messages */
.stk-msg {
margin: 0 0 20px;
padding: 12px 16px;
border-radius: 12px;
font-size: 14px;
font-weight: 500;
}
.stk-msg-error { background: var(--rose-soft); color: #be123c; }

/* Panel */
.stk-panel {
background: var(--card);
border-radius: 20px;
border: 1px solid var(--line);
padding: 28px;
margin-bottom: 24px;
box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}
.stk-panel-title {
display: flex;
align-items: center;
gap: 10px;
margin: 0 0 6px;
}
.stk-panel-title h3 {
margin: 0;
font-size: 18px;
font-weight: 700;
}
.stk-panel-sub {
margin: 0 0 22px 20px;
font-size: 13px;
color: var(--muted);
}
.stk-dot {
width: 10px;
height: 10px;
border-radius: 50%;
background: linear-gradient(135deg, #4f46e5, #0d9488);
flex-shrink: 0;
}

/* Table */
.stk-table-wrap {
overflow-x: auto;
border-radius: 14px;
border: 1px solid var(--line);
}
.stk-table {
width: 100%;
border-collapse: collapse;
font-size: 14px;
}
.stk-table thead th {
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
.stk-table tbody td {
padding: 14px 18px;
border-bottom: 1px solid #f1f5f9;
color: var(--ink);
white-space: nowrap;
vertical-align: middle;
}
.stk-table tbody tr:last-child td { border-bottom: none; }
.stk-table tbody tr:hover td { background: #fafbff; }

.stk-id { font-weight: 700; color: var(--indigo); }
.stk-name { font-weight: 600; }
.stk-muted { color: var(--muted); }

.stk-chip {
display: inline-flex;
align-items: center;
padding: 5px 12px;
border-radius: 999px;
font-weight: 600;
font-size: 12px;
letter-spacing: 0.02em;
}
.stk-chip-indigo { background: var(--indigo-soft); color: var(--indigo); }
.stk-chip-teal { background: var(--teal-soft); color: var(--teal); }
.stk-chip-amber { background: var(--amber-soft); color: var(--amber); }
.stk-chip-rose { background: var(--rose-soft); color: #be123c; }

/* Remaining progress */
.stk-progress {
display: flex;
align-items: center;
gap: 10px;
min-width: 180px;
}
.stk-progress-track {
flex: 1;
height: 8px;
border-radius: 999px;
background: #e2e8f0;
overflow: hidden;
}
.stk-progress-fill {
height: 100%;
border-radius: 999px;
background: linear-gradient(90deg, #4f46e5, #0d9488);
transition: width 0.4s ease;
}

.stk-empty {
text-align: center;
padding: 36px !important;
color: var(--muted);
}
.stk-loading {
color: var(--muted);
font-size: 14px;
padding: 12px 0;
}

@media (max-width: 640px) {
.stk-root { padding: 16px; }
.stk-hero h1 { font-size: 22px; }
.stk-panel { padding: 20px; }
}
`;

const getRemainingChip = (remaining: number, original: number) => {
const ratio = original > 0 ? remaining / original : 0;
if (remaining <= 0) return "stk-chip stk-chip-rose";
if (ratio < 0.25) return "stk-chip stk-chip-amber";
return "stk-chip stk-chip-teal";
};

const getPercent = (remaining: number, original: number) => {
if (original <= 0) return 0;
return Math.max(0, Math.min(100, (remaining / original) * 100));
};

function Stock() {
const [stock, setStock] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
getStock()
    .then((data) => setStock(data))
    .catch(() => setError("Unable to load stock data."))
    .finally(() => setLoading(false));
}, []);

const totalDrums = stock.reduce((sum, s) => sum + (Number(s.totalDrums) || 0), 0);
const totalRemaining = stock.reduce(
(sum, s) => sum + (Number(s.totalRemainingMetres) || 0),
0
);

return (
<div className="stk-root">
    <style>{styles}</style>

    {/* Hero Header */}
    <header className="stk-hero">
    <div>
        <h1>Stock Management</h1>
        <p>View available cable stock and remaining lengths.</p>
    </div>
    <span className="stk-count-pill">Stock Items: {stock.length}</span>
    </header>

    {/* Stat Cards */}
    <div className="stk-stats">
    <div className="stk-stat">
        <div
        className="stk-stat-icon"
        style={{ background: "#eef2ff", color: "#4f46e5" }}
        >
        📦
        </div>
        <div>
        <div className="stk-stat-label">Stock Items</div>
        <div className="stk-stat-value">{stock.length}</div>
        </div>
    </div>

    <div className="stk-stat">
        <div
        className="stk-stat-icon"
        style={{ background: "#fef3c7", color: "#d97706" }}
        >
        🧵
        </div>
        <div>
        <div className="stk-stat-label">Total Drums</div>
        <div className="stk-stat-value">{totalDrums}</div>
        </div>
    </div>

    <div className="stk-stat">
        <div
        className="stk-stat-icon"
        style={{ background: "#ccfbf1", color: "#0d9488" }}
        >
        📏
        </div>
        <div>
        <div className="stk-stat-label">Remaining Metres</div>
        <div className="stk-stat-value">{totalRemaining} m</div>
        </div>
    </div>
    </div>

    {/* Error */}
    {error && <div className="stk-msg stk-msg-error">{error}</div>}

    {/* Stock Table */}
    <section className="stk-panel">
    <div className="stk-panel-title">
        <span className="stk-dot" />
        <h3>Stock Overview</h3>
    </div>
    <p className="stk-panel-sub">Product-wise drums and remaining cable lengths</p>

    {loading ? (
        <p className="stk-loading">Loading stock...</p>
    ) : error ? null : (
        <div className="stk-table-wrap">
        <table className="stk-table">
            <thead>
            <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Total Drums</th>
                <th>Original Length</th>
                <th>Remaining Length</th>
            </tr>
            </thead>
            <tbody>
            {stock.length === 0 ? (
                <tr>
                <td colSpan={5} className="stk-empty">
                    No stock records found
                </td>
                </tr>
            ) : (
                stock.map((item, index) => {
                const original = Number(item.totalOriginalMetres) || 0;
                const remaining = Number(item.totalRemainingMetres) || 0;
                const percent = getPercent(remaining, original);

                return (
                    <tr key={item.productId ?? index}>
                    <td className="stk-id">#{item.productId ?? "—"}</td>

                    <td className="stk-name">
                        {item.product?.name ??
                        item.product?.productName ??
                        "—"}
                    </td>

                    <td>
                        <span className="stk-chip stk-chip-indigo">
                        {item.totalDrums ?? "—"}
                        </span>
                    </td>

                    <td className="stk-muted">
                        {item.totalOriginalMetres ?? 0} m
                    </td>

                    <td>
                        <div className="stk-progress">
                        <div className="stk-progress-track">
                            <div
                            className="stk-progress-fill"
                            style={{ width: `${percent}%` }}
                            />
                        </div>
                        <span className={getRemainingChip(remaining, original)}>
                            {item.totalRemainingMetres ?? 0} m
                        </span>
                        </div>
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

export default Stock;