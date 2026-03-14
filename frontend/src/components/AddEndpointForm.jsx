import { useState } from "react";
import { createEndpoint } from "../api/endpointApi";

export default function AddEndpointForm({ onAdded }) {
  const [form, setForm] = useState({ name: "", url: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createEndpoint(form);
      setForm({ name: "", url: "" });
      onAdded();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add endpoint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.title}>Add Endpoint</h2>
      {error && <p style={styles.error}>{error}</p>}
      <div style={styles.row}>
        <input
          style={styles.input}
          placeholder="Name (e.g. GitHub API)"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          style={styles.input}
          placeholder="URL (e.g. https://api.github.com)"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          required
          type="url"
        />
        <button style={styles.btn} type="submit" disabled={loading}>
          {loading ? "Adding..." : "+ Add"}
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: { background: "#1e293b", borderRadius: 12, padding: "20px 24px", marginBottom: 24 },
  title: { fontSize: 16, fontWeight: 600, marginBottom: 12, color: "#94a3b8" },
  row: { display: "flex", gap: 10, flexWrap: "wrap" },
  input: {
    flex: 1, minWidth: 180, padding: "10px 14px", borderRadius: 8,
    border: "1px solid #334155", background: "#0f172a", color: "#e2e8f0",
    fontSize: 14, outline: "none",
  },
  btn: {
    padding: "10px 20px", borderRadius: 8, background: "#3b82f6",
    color: "#fff", fontWeight: 600, fontSize: 14, whiteSpace: "nowrap",
  },
  error: { color: "#f87171", fontSize: 13, marginBottom: 8 },
};
