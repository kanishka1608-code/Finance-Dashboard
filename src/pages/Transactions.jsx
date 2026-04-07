function Transactions({ data }) {
  return (
    <div>
      {/* 🔥 Header */}
      <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
        Transactions
      </h1>
      <p style={{ color: "#666", marginBottom: "20px" }}>
        Here is your transaction history
      </p>

      {/* 📊 Table */}
      <div
        style={{
          background: "white",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          overflowX: "auto",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          {/* 🧾 Table Head */}
          <thead>
            <tr style={{ background: "#f9fafb", textAlign: "left" }}>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Account</th>
              <th style={thStyle}>Amount</th>
            </tr>
          </thead>

          {/* 📋 Table Body */}
          <tbody>
            {data.map((t, index) => (
              <tr
                key={index}
                style={{ borderBottom: "1px solid #eee" }}
              >
                <td style={tdStyle}>{t.date}</td>
                <td style={tdStyle}>{t.description}</td>
                <td style={tdStyle}>{t.category}</td>

                {/* 🎯 Type Badge */}
                <td style={tdStyle}>
                  <span
                    style={{
                      padding: "5px 10px",
                      borderRadius: "20px",
                      fontSize: "12px",
                      background:
                        t.type === "income" ? "#dcfce7" : "#fee2e2",
                      color:
                        t.type === "income" ? "#166534" : "#991b1b",
                    }}
                  >
                    {t.type}
                  </span>
                </td>

                <td style={tdStyle}>{t.account}</td>

                {/* 💰 Amount */}
                <td
                  style={{
                    ...tdStyle,
                    fontWeight: "500",
                    color:
                      t.type === "income" ? "#16a34a" : "#dc2626",
                  }}
                >
                  ₹ {t.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* 🔹 Styles */
const thStyle = {
  padding: "15px",
  fontSize: "14px",
  color: "#555",
};

const tdStyle = {
  padding: "15px",
  fontSize: "14px",
};

export default Transactions;