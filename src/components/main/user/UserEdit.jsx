import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_PREFIX } from "../../../constants/appConstants";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    position: "",
    department: "",
    startdate: "",
    imgUrl: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API_PREFIX}/users/${id}`);
        setFormData(res.data);
      } catch (err) {
        console.error("Failed to fetch user:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUser();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API_PREFIX}/users/${id}`, formData);
      alert("User updated successfully!");
      navigate("/user");
    } catch (err) {
      console.error("Failed to update user:", err);
      alert("Error updating user.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="main-content">
      <h2>Edit User</h2>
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
          Update
        </button>
      </form>
    </div>
  );
};

export default UserEdit;
