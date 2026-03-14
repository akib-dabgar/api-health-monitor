import { useEffect, useState } from "react";
import { getEndpointHistory } from "../api/endpointApi";
import ResponseChart from "./ResponseChart";

export default function LogsModal({ endpointId, name, onClose }) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEndpointHistory(endpointId)
      .then((res) => setLogs(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [endpointId]);

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={styles.title}>{name} — History</h3>
          <button style={styles.close} onClick={onClose}>✕</button>
        </div>

        {loading ? (
          <p style={styles.empty}>Loading...</p>
        ) : logs.length === 0 ? (
          <p style={styles.empty}>No logs yet.</p>
        ) : (
          <>
            <ResponseChart logs={logs} />
            <div style={styles.logList}>
              {logs.slice(0, 10).map((log) => (
                <div key={log._id} style={styles.logRow}>
                  <span style={{ color: log.status === "UP" ? "#22c55e" : "#ef4444", fontWeight: 700 }}>
                    {log.status === "UP" ? "🟢" : "🔴"} {log.status}
                  </span>
                  <span style={styles.logMeta}>
                    {log.responseTime != null ? `${log.responseTime}ms` : log.error || "Timeout"}
                  </span>
                  <span style={styles.logMeta}>
                    {new Date(log.checkedAt).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
  },
  modal: {
    background: "#1e293b", borderRadius: 16, padding: 24, width: "min(680px, 95vw)",
    maxHeight: "85vh", overflowY: "auto", border: "1px solid #334155",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  title: { fontSize: 16, fontWeight: 700, color: "#f1f5f9" },
  close: { background: "transparent", color: "#94a3b8", fontSize: 18, cursor: "pointer" },
  empty: { color: "#64748b", textAlign: "center", padding: 24 },
  logList: { marginTop: 16 },
  logRow: {
    display: "flex", gap: 16, alignItems: "center", padding: "8px 0",
    borderBottom: "1px solid #334155", fontSize: 13, flexWrap: "wrap",
  },
  logMeta: { color: "#94a3b8" },
};
