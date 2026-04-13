import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email === "admin@test.com" && password === "1234") {
      navigate("/dashboard"); // 👉 เปลี่ยนหน้า
    } else {
      setError("Invalid email or password ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <div className="bg-gray-800 p-8 rounded-2xl w-[350px]">
        <h1 className="text-2xl font-bold mb-6 text-center">🔐 Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-gray-700"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-gray-700"
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="text-red-400 mb-3">{error}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 p-3 rounded"
        >
          Login
        </button>
      </div>
    </div>
  );
}

function Dashboard() {
  const [spend, setSpend] = useState(0);
  const budget = 60;
  const isOver = spend > budget;

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-4">📊 Dashboard</h1>

      <input
        type="number"
        placeholder="Enter spend"
        onChange={(e) => setSpend(Number(e.target.value))}
        className="p-2 rounded bg-gray-700"
      />

      <h2 className="mt-4 text-xl">Spend: ${spend}</h2>
      <h3 className={isOver ? "text-red-400" : "text-green-400"}>
        {isOver ? "Over Budget" : "Normal"}
      </h3>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}