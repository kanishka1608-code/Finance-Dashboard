import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import Goals from "./pages/Goals";

function App() {

const transactions = [
  {
    date: "2026-04-01",
    description: "Salary",
    category: "Job",
    type: "income",
    account: "Bank",
    amount: 50000,
  },
  {
    date: "2026-04-01",
    description: "Groceries",
    category: "Food",
    type: "expense",
    account: "UPI",
    amount: 5000,
  },
  {
    date: "2026-04-02",
    description: "Groceries",
    category: "Food",
    type: "expense",
    account: "UPI",
    amount: 1200,
  },
  {
    date: "2026-04-03",
    description: "hobby",
    category: "jwelery",
    type: "expense",
    account: "UPI",
    amount: 800,
  },{
    date: "2026-04-04",
    description: "Games",
    category: "badminton",
    type: "expense",
    account: "UPI",
    amount: 1200,
  }, {
    date: "2026-04-07",
    description: "Groceries",
    category: "clothes",
    type: "expense",
    account: "UPI",
    amount: 900,
  },
];

  const data = [
    { date: "Apr 1", amount: 5000, type: "income", category: "Salary" },
    { date: "Apr 2", amount: 2000, type: "expense", category: "Food" },
    { date: "Apr 3", amount: 1500, type: "expense", category: "Travel" },
  ];

  return (
    <Router>
      <div style={{ display: "flex" }}>
        
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<Dashboard data={data} />} />
            <Route path="/transactions" element={<Transactions data={data} />} />
            <Route path="/insights" element={<Insights data={transactions} />} />
            <Route path="/goals" element={<Goals />} />
            <Route path="/insights" element={<Insights data={transactions} />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;