document.getElementById("sosBtn").addEventListener("click", async () => {
  const loc = prompt("Your location:");
  if (!loc) return;
  try {
    await fetch(`http://127.0.0.1:8000/emergency?incident_type=SOS&location=${encodeURIComponent(loc)}&severity=Critical&description=SOS+triggered`, { method: "POST" });
    alert("🚨 SOS sent — help notified.");
    loadReports();
    loadMapMarkers();
  } catch (e) {
    alert("Backend not connected");
  }
});