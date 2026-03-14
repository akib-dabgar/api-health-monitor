export default function StatsBar({ endpoints }) {
  const total = endpoints.length;
  const up = endpoints.filter((e) => e.lastStatus === "UP").length;
  const down = endpoints.filter((e) => e.lastStatus === "DOWN").length;
  const avgResponse =
    endpoints.filter((e) => e.lastResponseTime != null).length > 0
      ? Math.round(
          endpoints
            .filter((e) => e.lastResponseTime != null)
            .reduce((sum, e) => sum + e.lastResponseTime, 0) /
            endpoints.filter((e) => e.lastResponseTime != null).length
        )
      : null;

  return (
    <div style={styles.bar}>
      {[
        { label: "Total", value: total, color: "#94a3b8" },
        { label: "Up", value: up, color: "#22c55e" },
        { label: "Down", value: down, color: "#ef4444" },
        { label: "Avg Response", value: avgResponse != null ? `${avgResponse}ms` : "—", color: "#3b82f6" },
      ].map(({ label, value, color }) => (
        <div key={label} style={styles.stat}>
          <span style={{ ...styles.value, color }}>{value}</span>
          <span style={styles.label}>{label}</span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  bar: {
    display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 24,
  },
  stat: {
    flex: 1, minWidth: 100, background: "#1e293b", borderRadius: 12,
    padding: "16px 20px", display: "flex", flexDirection: "column", gap: 4,
    border: "1px solid #334155",
  },
  value: { fontSize: 28, fontWeight: 700 },
  label: { fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: 1 },
};
