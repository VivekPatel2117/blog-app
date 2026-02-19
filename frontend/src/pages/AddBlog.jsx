import { useEffect, useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export default function AddBlog() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({});
  const [role, setRole] = useState("");

  const token = localStorage.getItem("token");

  // Decode role from JWT
  useEffect(() => {
    if (token) {
      const decoded = jwtDecode(token);
      setRole(decoded.role);
    }
  }, [token]);

  const fetchBlogs = async () => {
    
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/blogs`);
    setBlogs(res.data);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const addBlog = async () => {
    await axios.post(`${import.meta.env.VITE_API_URL}/blogs`, form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchBlogs();
  };

  const deleteBlog = async id => {
    await axios.delete(`${import.meta.env.VITE_API_URL}/blogs/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchBlogs();
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Blog Dashboard</h1>

      {/* Add Blog Form */}
      <div className="bg-white p-4 rounded shadow mb-6">
        <input
          className="border p-2 w-full mb-2"
          placeholder="Title"
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Content"
          onChange={e => setForm({ ...form, content: e.target.value })}
        />
        <button
          onClick={addBlog}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Blog
        </button>
      </div>

      {/* Blog List */}
      {blogs.map(blog => (
        <div key={blog.id} className="bg-white p-4 rounded shadow mb-3">
          <h2 className="text-xl font-bold">{blog.title}</h2>
          <p>{blog.content}</p>
          <p className="text-sm text-gray-500">By {blog.author}</p>

          {/* ✅ Show Delete ONLY if Admin */}
          {role === "admin" && (
            <button
              onClick={() => deleteBlog(blog.id)}
              className="bg-red-500 text-white px-3 py-1 rounded mt-2"
            >
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
