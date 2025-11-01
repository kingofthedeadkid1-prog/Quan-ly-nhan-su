import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_PREFIX } from "../../../constants/appConstants";

const UserAdd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    position: "",
    department: "",
    startdate: "",
    imgUrl: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_PREFIX}/users`, formData);
      alert("User added successfully!");
      navigate("/user");
    } catch (error) {
      console.error("Error adding user:", error);
      alert("Failed to add user.");
    }
  };

  return (
    <div className="main-content">
      <h2>Add New User</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Full Name: </label>
          <input
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Email: </label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Position: </label>
          <input
            name="position"
            value={formData.position}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Department: </label>
          <input
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Start Date: </label>
          <input
            name="startdate"
            value={formData.startdate}
            onChange={handleChange}
            required
          />
        </div>
        <button className="btn btn-submission" type="submit">
          Create
        </button>
      </form>
    </div>
  );
};

export default UserAdd;
