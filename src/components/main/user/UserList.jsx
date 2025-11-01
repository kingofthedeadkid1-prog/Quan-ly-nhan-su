"use client";

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_PREFIX } from "../../../constants/appConstants";

const getFilterKey = (path) => {
  if (path.includes("manage-admin")) return "admin";
  if (path.includes("manage-user")) return "user";
  return "all";
};

const UserList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API_PREFIX}/users`);
        const data = response.data;

        const filterKey = getFilterKey(location.pathname);
        const filtered =
          filterKey === "all"
            ? data
            : data.filter(
                (user) => user.type === filterKey || user.type === "all"
              );

        setUsers(filtered);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [location.pathname]);

  if (loading) return <p>Loading...</p>;

  const handleRemoveuser = async (userId, fullname) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove "${fullname}"?`
    );
    if (!confirmed) return;

    try {
      await axios.delete(`${API_PREFIX}/users/${userId}`);
      alert("User removed successfully!");
      setUsers((prev) => prev.filter((p) => p.id !== userId));
    } catch (err) {
      console.error("Failed to remove user:", err);
      alert("Failed to remove user.");
    }
  };

  return (
    <div className="main-content">
      <h2>User List</h2>

      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>FullName</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Start Date</th>
              <th>
                <a
                  href="#"
                  className="btn btn-add"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/user/add");
                  }}
                >
                  Add
                </a>
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.fullname}</td>
                <td>{user.email}</td>
                <td>{user.position}</td>
                <td>{user.department}</td>
                <td>{user.startdate}</td>
                <td>
                  <a
                    href="#"
                    className="btn btn-view"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/user/view/${user.id}`);
                    }}
                  >
                    View
                  </a>
                  <a
                    href="#"
                    className="btn btn-edit"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/user/edit/${user.id}`);
                    }}
                  >
                    Edit
                  </a>
                  <a
                    href="#"
                    className="btn btn-remove"
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemoveuser(user.id, user.fullname);
                    }}
                  >
                    Remove
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
