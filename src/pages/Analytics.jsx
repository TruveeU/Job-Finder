import "./Analytics.css";

function Analytics({ applications }) {
  const total = applications.length;
  const applied = applications.filter(a => a.status === "Applied").length;
  const interview = applications.filter(a => a.status === "Interview").length;
  const offers = applications.filter(a => a.status === "Offer").length;
  const rejected = applications.filter(a => a.status === "Rejected").length;

  const getPercentage = (count) => total ? (count / total) * 100 : 0;

  const stats = [
    { label: "Applied", value: applied, color: "#6366f1" },
    { label: "Interview", value: interview, color: "#f59e0b" },
    { label: "Offer", value: offers, color: "#10b981" },
    { label: "Rejected", value: rejected, color: "#ef4444" },
  ];

  return (
    <div className="analytics-container">
      <h2>Analytics</h2>
      <div className="bars-container">
        {stats.map(stat => (
          <div key={stat.label} className="bar-item">
            <span className="bar-label">{stat.label} ({stat.value})</span>
            <div className="bar-background">
              <div
                className="bar-fill"
                style={{
                  width: `${getPercentage(stat.value)}%`,
                  backgroundColor: stat.color
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Analytics;