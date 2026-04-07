function Goals() {
  const goals = [
    {
      title: "Emergency Fund",
      saved: 62000,
      target: 150000,
      daysLeft: 270,
      color: "#6366f1",
    },
    {
      title: "Europe Vacation",
      saved: 22000,
      target: 80000,
      daysLeft: 149,
      color: "#f59e0b",
    },
    {
      title: "New Laptop",
      saved: 45000,
      target: 90000,
      daysLeft: 86,
      color: "#10b981",
    },
    {
      title: "Home Down Payment",
      saved: 120000,
      target: 500000,
      daysLeft: 422,
      color: "#ef4444",
    },
  ];

  return (
    <div>
      {/* 🔥 Header */}
      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
        Goal Tracker
      </h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        ₹2,49,000 saved of ₹8,20,000 total target
      </p>

      {/* 🧱 Goals Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
        }}
      >
        {goals.map((goal, index) => {
          const percentage = Math.round(
            (goal.saved / goal.target) * 100
          );
          const remaining = goal.target - goal.saved;

          return (
            <div
              key={index}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              {/* 🧾 Title + Icons */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>{goal.title}</h3>
                  <p style={{ color: "#666", fontSize: "14px" }}>
                    {goal.daysLeft} days left
                  </p>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <span style={{ cursor: "pointer" }}>✏️</span>
                  <span style={{ cursor: "pointer" }}>🗑️</span>
                </div>
              </div>

              {/* 💰 Saved Amount */}
              <p style={{ marginTop: "15px", fontWeight: "500" }}>
                ₹{goal.saved.toLocaleString()} saved
              </p>

              {/* 📊 Progress Bar */}
              <div
                style={{
                  height: "8px",
                  background: "#eee",
                  borderRadius: "10px",
                  overflow: "hidden",
                  marginBottom: "10px",
                }}
              >
                <div
                  style={{
                    width: `${percentage}%`,
                    height: "100%",
                    background: goal.color,
                  }}
                ></div>
              </div>

              {/* 📉 Details */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                  color: "#666",
                }}
              >
                <span>Target: ₹{goal.target.toLocaleString()}</span>
                <span>₹{remaining.toLocaleString()} remaining</span>
              </div>

              {/* ➕ Add Savings Button */}
              <button
                style={{
                  marginTop: "15px",
                  width: "100%",
                  padding: "10px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#f3f4f6",
                  cursor: "pointer",
                }}
              >
                + Add Savings
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Goals;