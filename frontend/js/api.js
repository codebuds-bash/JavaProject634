const API_BASE = "http://localhost:8080/api";

export async function fetchVehicles() {
  try {
    const res = await fetch(`${API_BASE}/vehicles`);
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch vehicles", err);
    return [];
  }
}
