import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ReadUser = () => {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    const res = await axios.get("http://localhost:3000/users");
    setUsers(res.data);
  };

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:3000/users/${id}`);
    getUsers();
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div>
      <h2>All Users</h2>
      <Link to="/create">Create User</Link>
      <br /><br />

      {users.map((u) => (
        <div key={u.id} style={{ marginBottom: "10px" }}>
          <p>Name: {u.name}</p>
          <p>Email: {u.email}</p>
          <p>Password: {u.password}</p>

          <Link to={`/update/${u.id}`}>Update</Link>
          <button onClick={() => deleteUser(u.id)}>Delete</button>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default ReadUser;