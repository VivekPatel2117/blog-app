import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ role: "user" });
  const navigate = useNavigate();

  const handleRegister = async () => {
    await axios.post(`${import.meta.env.VITE_API_URL}/register`, form);
    navigate("/");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl mb-4 font-bold">Register</h2>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Username"
          onChange={e => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          className="w-full border p-2 mb-3"
          placeholder="Password"
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        <select
          className="w-full border p-2 mb-3"
          onChange={e => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 text-white p-2 rounded"
        >
          Register
        </button>

        <Link to="/" className="text-blue-500 block mt-3">
          Back to Login
        </Link>
      </div>
    </div>
  );
}
