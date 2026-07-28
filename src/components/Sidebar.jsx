function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "20px",
      }}
    >
      <h2>MediTwin AI</h2>

      <hr />

      <p>🏠 Dashboard</p>
      <p>👨‍⚕️ Doctors</p>
      <p>🧑‍🤝‍🧑 Patients</p>
      <p>📅 Appointments</p>
      <p>📊 Reports</p>
      <p>⚙️ Settings</p>
    </div>
  );
}

export default Sidebar;