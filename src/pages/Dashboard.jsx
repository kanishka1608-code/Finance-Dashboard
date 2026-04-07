import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Dashboard({ data }) {
  const income = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expenses = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expenses;

  // Dummy upcoming bills
  const bills = [
    { name: "Electricity Bill", amount: 1200, date: "Apr 10" },
    { name: "Netflix Subscription", amount: 499, date: "Apr 12" },
    { name: "WiFi Bill", amount: 899, date: "Apr 15" },
  ];

  return (
    <div>
      {/* 🔥 Welcome Section */}
      <h1 style={{ fontSize: "32px", fontWeight: "bold" }}>
        Welcome back, Khushi!
      </h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        Here is your finance summary for today
      </p>

      {/* 💰 Summary Cards */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <Card title="Total Balance" value={balance} />
        <Card title="Total Income" value={income} />
        <Card title="Total Expenses" value={expenses} />
      </div>

      {/* 📊 Graph + Bills */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* 📈 Line Graph */}
        <div
          style={{
            flex: 2,
            minWidth: "400px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ marginBottom: "10px" }}>Balance Trend</h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="amount" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 📋 Upcoming Bills */}
        <div
          style={{
            flex: 1,
            minWidth: "250px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>Upcoming Bills</h3>
          </div>

          <button
            style={{
              marginBottom: "10px",
              background: "transparent",
              border: "none",
              color: "#2563eb",
              cursor: "pointer",
            }}
          >
            View All
          </button>

          {bills.map((bill, index) => (
            <div
              key={index}
              style={{
                padding: "10px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <p style={{ margin: 0, fontWeight: "500" }}>{bill.name}</p>
              <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>
                ₹{bill.amount} • {bill.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 🔹 Card Component */
function Card({ title, value }) {
  return (
    <div
      style={{
        flex: 1,
        minWidth: "200px",
        padding: "20px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <p style={{ color: "#666", marginBottom: "5px" }}>{title}</p>
      <h2 style={{ margin: 0 }}>₹ {value}</h2>
    </div>
  );
}

export default Dashboard;