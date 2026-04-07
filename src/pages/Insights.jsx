import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Insights({ data = [] }) {

  /* 🔥 SAFETY FIX (prevents blank page) */
  if (!data || data.length === 0) {
    return <p>No data available</p>;
  }

  /* 🔹 1. CATEGORY TOTALS */
  const categoryMap = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    category: key,
    amount: categoryMap[key],
  }));

  /* 🔹 2. DAILY SPENDING (HEATMAP STYLE GRID) */
  const daysMap = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      const day = new Date(t.date).getDate();
      daysMap[day] = (daysMap[day] || 0) + t.amount;
    }
  });

  const heatmapData = Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    return {
      day,
      value: daysMap[day] || 0,
    };
  });

  /* 🔹 3. TOP CATEGORY */
  const topCategory =
    categoryData.sort((a, b) => b.amount - a.amount)[0];

  return (
    <div
      style={{
        height: "calc(100vh - 80px)", // 🚨 NO SCROLL
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >
      {/* 🔥 HEADER */}
      <div>
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>
          Insights
        </h1>
        <p style={{ color: "#666" }}>
          Your financial behavior this month
        </p>
      </div>

      {/* 🔥 HEATMAP */}
      <div
        style={{
          flex: 1,
          background: "white",
          borderRadius: "12px",
          padding: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h3 style={{ marginBottom: "10px" }}>
          Monthly Spending Heatmap
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gap: "5px",
          }}
        >
          {heatmapData.map((d, i) => (
            <div
              key={i}
              style={{
                height: "25px",
                borderRadius: "4px",
                background:
                  d.value === 0
                    ? "#eee"
                    : `rgba(37, 99, 235, ${Math.min(
                        d.value / 2000,
                        1
                      )})`,
              }}
            />
          ))}
        </div>
      </div>

      {/* 🔥 LOWER SECTION */}
      <div
        style={{
          flex: 1,
          display: "flex",
          gap: "15px",
        }}
      >
        {/* 📊 CATEGORY GRAPH */}
        <div
          style={{
            flex: 2,
            background: "white",
            borderRadius: "12px",
            padding: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Spending by Category</h3>

          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={categoryData}>
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 🏆 TOP CATEGORY BOX */}
        <div
          style={{
            flex: 1,
            background: "white",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Top Spending</h3>

          {topCategory ? (
            <>
              <p style={{ fontSize: "18px", fontWeight: "bold" }}>
                {topCategory.category}
              </p>
              <p style={{ color: "#dc2626" }}>
                ₹ {topCategory.amount}
              </p>
            </>
          ) : (
            <p>No expense data</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Insights;