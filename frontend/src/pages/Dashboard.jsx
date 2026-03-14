import { useEffect, useState, useCallback } from "react";
import { getEndpoints } from "../api/endpointApi";
import AddEndpointForm from "../components/AddEndpointForm";
import EndpointCard from "../components/EndpointCard";
import StatsBar from "../components/StatsBar";

export default function Dashboard() {
  const [endpoints, setEndpoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(null);

  const fetchEndpoints = useCallback(async () => {
    try {
      const res = await getEndpoints();
      setEndpoints(res.data.data);
      setLastRefresh(new Date());
    } catch {
      // silently fail on auto-refresh
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEndpoints();
    // Auto-refresh every 30 seconds to show updated statuses
    const interval = setInterval(fetchEndpoints, 30000);
    return () => clearInterval(interval);
  }, [fetchEndpoints]);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>🔍 API Health Monitor</h1>
          <p style={styles.subtitle}>Monitoring {endpoints.length} endpoint(s) — checks every 60s</p>
        </div>
        <div style={styles.refreshInfo}>
          {lastRefresh && (
            <span style={styles.refreshText}>
              Last refresh: {lastRefresh.toLocaleTimeString()}
            </span>
          )}
          <button style={styles.refreshBtn} onClick={fetchEndpoints}>↻ Refresh</button>
        </div>
      </header>

      <StatsBar endpoints={endpoints} />
      <AddEndpointForm onAdded={fetchEndpoints} />

      {loading ? (
        <p style={styles.empty}>Loading endpoints...</p>
      ) : endpoints.length === 0 ? (
        <p style={styles.empty}>No endpoints yet. Add one above to start monitoring.</p>
      ) : (
        <div>
          {endpoints.map((ep) => (
            <EndpointCard key={ep._id} endpoint={ep} onDeleted={fetchEndpoints} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { maxWidth: 900, margin: "0 auto", padding: "32px 16px" },
  header: {
    display: "flex", justifyContent: "space-between", alignItems: "flex-start",
    flexWrap: "wrap", gap: 12, marginBottom: 24,
  },
  title: { fontSize: 26, fontWeight: 800, color: "#f1f5f9" },
  subtitle: { fontSize: 13, color: "#64748b", marginTop: 4 },
  refreshInfo: { display: "flex", alignItems: "center", gap: 10 },
  refreshText: { fontSize: 12, color: "#64748b" },
  refreshBtn: {
    padding: "8px 16px", borderRadius: 8, background: "#1e293b",
    color: "#94a3b8", fontSize: 13, fontWeight: 600, border: "1px solid #334155",
  },
  empty: { color: "#64748b", textAlign: "center", padding: "48px 0", fontSize: 15 },
};
