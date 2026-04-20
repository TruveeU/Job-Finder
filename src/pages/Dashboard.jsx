import "./Dashboard.css";

function Dashboard({ applications }) {
  const total = applications.length;
  const applied = applications.filter(a => a.status === "Applied").length;
  const interview = applications.filter(a => a.status === "Interview").length;
  const offers = applications.filter(a => a.status === "Offer").length;
  const rejected = applications.filter(a => a.status === "Rejected").length;

  const stats = [
    { label: "Total", value: total, color: "#6366f1" },
    { label: "Applied", value: applied, color: "#4f46e5" },
    { label: "Interview", value: interview, color: "#f59e0b" },
    { label: "Offer", value: offers, color: "#10b981" },
    { label: "Rejected", value: rejected, color: "#ef4444" },
  ];

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      <div className="dashboard-cards">
        {stats.map((stat) => (
          <div
            className="dashboard-card"
            key={stat.label}
            style={{ backgroundColor: stat.color + "33", borderLeft: `6px solid ${stat.color}` }}
          >
            <h3>{stat.label}</h3>
            <p>{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;