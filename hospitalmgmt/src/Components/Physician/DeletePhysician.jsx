import React, { useState } from "react";
import api from "../../api";

const DeletePhysician = () => {
  const [physicianId, setPhysicianId] = useState("");
  const [message, setMessage] = useState("");

  const handleDelete = async () => {
    try {
      await api.delete(`/api/v1/hms/physician/${physicianId}`);
      setMessage("Physician deleted successfully.");
    } catch (error) {
      console.error("Delete error:", error);
      setMessage("Failed to delete physician. Please check the ID.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Delete Physician</h2>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Enter Physician ID"
        value={physicianId}
        onChange={(e) => setPhysicianId(e.target.value)}
      />
      <button className="btn btn-danger" onClick={handleDelete}>
        Delete
      </button>
      {message && <div className="alert alert-info mt-3">{message}</div>}
    </div>
  );
};

export default DeletePhysician;
