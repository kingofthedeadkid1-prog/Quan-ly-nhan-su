import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { API_PREFIX } from "../../../constants/appConstants";

const UserView = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${API_PREFIX}/users/${id}`);
        setUser(response.data);
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUser();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>User not found.</p>;

  return (
    <div className="main-content">
      <h2 style={{ textAlign: "left" }}>User View</h2>
      <div style={{ textAlign: "left" }}>
        <p>
          <strong>ID:</strong> {user.id}
        </p>
        <p>
          <strong>FullName:</strong> {user.fullname}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Position:</strong> ${user.position}
        </p>
        <p>
          <strong>Department:</strong> {user.department}
        </p>
        <p>
          <strong>Start Date:</strong> {user.startdate}
        </p>
      </div>
    </div>
  );
};

export default UserView;
