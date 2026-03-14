import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

export const getEndpoints = () => api.get("/endpoints");
export const createEndpoint = (data) => api.post("/endpoints", data);
export const deleteEndpoint = (id) => api.delete(`/endpoints/${id}`);
export const updateEndpoint = (id, data) => api.put(`/endpoints/${id}`, data);
export const getEndpointLogs = (id, limit = 10) =>
  api.get(`/endpoints/${id}/logs?limit=${limit}`);
export const getEndpointHistory = (id) => api.get(`/endpoints/${id}/history`);
