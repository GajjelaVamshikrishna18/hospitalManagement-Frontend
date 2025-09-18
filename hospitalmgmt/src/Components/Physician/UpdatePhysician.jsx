import React, { useState } from "react";
import api from "../../api"; // Make sure this is correctly configured

const UpdatePhysician = () => {
  const [physicianId, setPhysicianId] = useState("");
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    department: '',
    educationQualification: '',
    yearsOfExperience: '',
    state: '',
    insurancePlan: ''
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const response = await api.put(`/api/v1/hms/physician/${physicianId}`, formData);
      setMessage("Physician updated successfully.");
      console.log("Updated Physician:", response.data.data);
    } catch (error) {
      console.error("Update error:", error);
      setMessage("Failed to update physician.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Update Physician</h2>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Physician ID"
        value={physicianId}
        onChange={(e) => setPhysicianId(e.target.value)}
      />

      <input
        type="text"
        name="firstName"
        value={formData.firstName}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="First Name"
      />
      <input
        type="text"
        name="lastName"
        value={formData.lastName}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Last Name"
      />
      <input
        type="text"
        name="department"
        value={formData.department}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Department"
      />
      <input
        type="text"
        name="educationQualification"
        value={formData.educationQualification}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Education Qualification"
      />
      <input
        type="number"
        name="yearsOfExperience"
        value={formData.yearsOfExperience}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Years of Experience"
      />
      <input
        type="text"
        name="state"
        value={formData.state}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="State"
      />
      <input
        type="text"
        name="insurancePlan"
        value={formData.insurancePlan}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Insurance Plan"
      />

      <button className="btn btn-warning mt-2" onClick={handleUpdate}>
        Update Physician
      </button>

      {message && <div className="alert alert-info mt-3">{message}</div>}
    </div>
  );
};

export default UpdatePhysician;
