import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const getUser = async () => {
    const res = await axios.get(`http://localhost:3000/users/${id}`);
    setForm(res.data);
  };

  useEffect(() => {
    getUser();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:3000/users/${id}`, form);

    navigate("/");  // back to home
  };

  return (
    <div>
      <h2>Update User</h2>

      <form onSubmit={handleUpdate}>
        <input name="name" value={form.name} onChange={handleChange} /><br />
        <input name="email" value={form.email} onChange={handleChange} /><br />
        <input name="password" value={form.password} onChange={handleChange} /><br /><br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default UpdateUser;