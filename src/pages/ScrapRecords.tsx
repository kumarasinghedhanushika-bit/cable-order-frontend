    import { useEffect, useState } from "react";

    const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

    .scr-root {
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
    .scr-root * { box-sizing: border-box; }

    /* Header */
    .scr-hero {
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
    .scr-hero h1 {
    margin: 0 0 6px;
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -0.02em;
    }
    .scr-hero p {
    margin: 0;
    opacity: 0.85;
    font-size: 15px;
    }
    .scr-count-pill {
    background: rgba(255, 255, 255, 0.18);
    border: 1px solid rgba(255, 255, 255, 0.35);
    padding: 10px 18px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 14px;
    white-space: nowrap;
    }

    /* Stat cards */
    .scr-stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    margin: 24px 0;
    }
    .scr-stat {
    background: var(--card);
    border-radius: 16px;
    padding: 20px;
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    gap: 14px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .scr-stat:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px -14px rgba(15, 23, 42, 0.25);
    }
    .scr-stat-icon {
    width: 46px;
    height: 46px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 20px;
    flex-shrink: 0;
    }
    .scr-stat-label {
    font-size: 13px;
    color: var(--muted);
    font-weight: 500;
    }
    .scr-stat-value {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    margin-top: 2px;
    }

    /* Messages */
    .scr-msg {
    margin: 0 0 20px;
    padding: 12px 16px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 500;
    }
    .scr-msg-error { background: var(--rose-soft); color: #be123c; }

    /* Panel */
    .scr-panel {
    background: var(--card);
    border-radius: 20px;
    border: 1px solid var(--line);
    padding: 28px;
    margin-bottom: 24px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .scr-panel-title {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 6px;
    }
    .scr-panel-title h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    }
    .scr-panel-sub {
    margin: 0 0 22px 20px;
    font-size: 13px;
    color: var(--muted);
    }
    .scr-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4f46e5, #0d9488);
    flex-shrink: 0;
    }

    /* Table */
    .scr-table-wrap {
    overflow-x: auto;
    border-radius: 14px;
    border: 1px solid var(--line);
    }
    .scr-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
    }
    .scr-table thead th {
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
    .scr-table tbody td {
    padding: 14px 18px;
    border-bottom: 1px solid #f1f5f9;
    color: var(--ink);
    white-space: nowrap;
    vertical-align: middle;
    }
    .scr-table tbody tr:last-child td { border-bottom: none; }
    .scr-table tbody tr:hover td { background: #fafbff; }

    .scr-id { font-weight: 700; color: var(--indigo); }
    .scr-drum {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 8px;
    background: linear-gradient(120deg, #eef2ff, #ccfbf1);
    font-weight: 600;
    font-size: 13px;
    }
    .scr-muted { color: var(--muted); }

    .scr-chip {
    display: inline-flex;
    align-items: center;
    padding: 5px 12px;
    border-radius: 999px;
    font-weight: 600;
    font-size: 12px;
    letter-spacing: 0.02em;
    }
    .scr-chip-metres { background: var(--amber-soft); color: var(--amber); }
    .scr-chip-reason { background: var(--indigo-soft); color: var(--indigo); }

    .scr-empty {
    text-align: center;
    padding: 36px !important;
    color: var(--muted);
    }
    .scr-loading {
    color: var(--muted);
    font-size: 14px;
    padding: 12px 0;
    }

    @media (max-width: 640px) {
    .scr-root { padding: 16px; }
    .scr-hero h1 { font-size: 22px; }
    .scr-panel { padding: 20px; }
    }
    `;

    const getScrapMetres = (record: any): number =>
    Number(record.scrapMetres ?? record.scrapLength ?? 0) || 0;

    const getDisplayDate = (record: any): string => {
    if (record.createdAt) return new Date(record.createdAt).toLocaleDateString();
    return record.date ?? "—";
    };

    function ScrapRecords() {
    const [records, setRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("http://localhost:5000/api/scrap-records")
        .then((response) => {
            if (!response.ok) {
            throw new Error("Failed to fetch scrap records");
            }
            return response.json();
        })
        .then((data) => setRecords(data))
        .catch(() => setError("Unable to load scrap records."))
        .finally(() => setLoading(false));
    }, []);

    const totalScrap = records.reduce((sum, r) => sum + getScrapMetres(r), 0);
    const drumsAffected = new Set(
        records.map((r) => r.drumId).filter((id) => id != null)
    ).size;

    return (
        <div className="scr-root">
        <style>{styles}</style>

        {/* Hero Header */}
        <header className="scr-hero">
            <div>
            <h1>Scrap Records</h1>
            <p>View cable scrap records</p>
            </div>
            <span className="scr-count-pill">Total Records: {records.length}</span>
        </header>

        {/* Stat Cards */}
        <div className="scr-stats">
            <div className="scr-stat">
            <div
                className="scr-stat-icon"
                style={{ background: "#eef2ff", color: "#4f46e5" }}
            >
                🗂️
            </div>
            <div>
                <div className="scr-stat-label">Total Records</div>
                <div className="scr-stat-value">{records.length}</div>
            </div>
            </div>

            <div className="scr-stat">
            <div
                className="scr-stat-icon"
                style={{ background: "#fef3c7", color: "#d97706" }}
            >
                ✂️
            </div>
            <div>
                <div className="scr-stat-label">Total Scrap Metres</div>
                <div className="scr-stat-value">{totalScrap} m</div>
            </div>
            </div>

            <div className="scr-stat">
            <div
                className="scr-stat-icon"
                style={{ background: "#ccfbf1", color: "#0d9488" }}
            >
                🧵
            </div>
            <div>
                <div className="scr-stat-label">Drums Affected</div>
                <div className="scr-stat-value">{drumsAffected}</div>
            </div>
            </div>
        </div>

        {/* Error */}
        {error && <div className="scr-msg scr-msg-error">{error}</div>}

        {/* Table */}
        <section className="scr-panel">
            <div className="scr-panel-title">
            <span className="scr-dot" />
            <h3>All Scrap Records</h3>
            </div>
            <p className="scr-panel-sub">View cable scrap records</p>

            {loading ? (
            <p className="scr-loading">Loading scrap records...</p>
            ) : error ? null : (
            <div className="scr-table-wrap">
                <table className="scr-table">
                <thead>
                    <tr>
                    <th>ID</th>
                    <th>Drum ID</th>
                    <th>Scrap Metres</th>
                    <th>Date</th>
                    <th>Reason</th>
                    </tr>
                </thead>
                <tbody>
                    {records.length === 0 ? (
                    <tr>
                        <td colSpan={5} className="scr-empty">
                        No scrap records found
                        </td>
                    </tr>
                    ) : (
                    records.map((record, index) => (
                        <tr key={record.id ?? index}>
                        <td className="scr-id">#{record.id}</td>

                        <td>
                            <span className="scr-drum">
                            {record.drumId ?? "—"}
                            </span>
                        </td>

                        <td>
                            <span className="scr-chip scr-chip-metres">
                            {record.scrapMetres ?? record.scrapLength ?? "—"} m
                            </span>
                        </td>

                        <td className="scr-muted">{getDisplayDate(record)}</td>

                        <td>
                            {record.reason ? (
                            <span className="scr-chip scr-chip-reason">
                                {record.reason}
                            </span>
                            ) : (
                            <span className="scr-muted">—</span>
                            )}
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

    export default ScrapRecords;