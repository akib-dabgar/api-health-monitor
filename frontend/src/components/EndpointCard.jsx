import { useState } from "react";
import { deleteEndpoint } from "../api/endpointApi";
import LogsModal from "./LogsModal";

const STATUS_COLOR = { UP: "#22c55e", DOWN: "#ef4444", PENDING: "#f59e0b" };
const STATUS_ICON = { UP: "🟢", DOWN: "🔴", PENDING: "🟡" };

export default function EndpointCard({ endpoint, onDeleted }) {
  const [showLogs, setShowLogs] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${endpoint.name}"?`)) return;
    setDeleting(true);
    try {
      await deleteEndpoint(endpoint._id);
      onDeleted();
    } catch {
      setDeleting(false);
    }
  };

  const { lastStatus = "PENDING", lastResponseTime, lastCheckedAt, name, url } = endpoint;

  return (
    <>
      <div style={styles.card}>
        <div style={styles.left}>
          <span style={{ fontSize: 20 }}>{STATUS_ICON[lastStatus]}</span>
          <div>
            <p style={styles.name}>{name}</p>
            <a href={url} target="_blank" rel="noreferrer" style={styles.url}>{url}</a>
          </div>
        </div>
        <div style={styles.right}>
          <span style={{ ...styles.badge, background: STATUS_COLOR[lastStatus] + "22", color: STATUS_COLOR[lastStatus] }}>
            {lastStatus}
          </span>
          <span style={styles.meta}>
            {lastResponseTime != null ? `${lastResponseTime}ms` : "—"}
          </span>
          <span style={styles.meta}>
            {lastCheckedAt ? new Date(lastCheckedAt).toLocaleTimeString() : "Not checked yet"}
          </span>
          <button style={styles.logsBtn} onClick={() => setShowLogs(true)}>Logs</button>
          <button style={styles.deleteBtn} onClick={handleDelete} disabled={deleting}>
            {deleting ? "..." : "✕"}
          </button>
        </div>
      </div>
      {showLogs && (
        <LogsModal endpointId={endpoint._id} name={name} onClose={() => setShowLogs(false)} />
      )}
    </>
  );
}

const styles = {
  card: {
    background: "#1e293b", borderRadius: 12, padding: "16px 20px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    flexWrap: "wrap", gap: 12, marginBottom: 10,
    border: "1px solid #334155",
  },
  left: { display: "flex", alignItems: "center", gap: 12 },
  right: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  name: { fontWeight: 600, fontSize: 15, color: "#f1f5f9" },
  url: { fontSize: 12, color: "#64748b" },
  badge: { padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 },
  meta: { fontSize: 13, color: "#94a3b8" },
  logsBtn: {
    padding: "5px 12px", borderRadius: 6, background: "#334155",
    color: "#94a3b8", fontSize: 12, fontWeight: 600,
  },
  deleteBtn: {
    padding: "5px 10px", borderRadius: 6, background: "#450a0a",
    color: "#f87171", fontSize: 13, fontWeight: 700,
  },
};
