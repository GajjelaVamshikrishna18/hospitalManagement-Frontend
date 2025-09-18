import React, { useState } from "react";
import api from "../../api"; // Make sure this is correctly configured

const UpdatePatient = () => {
  const [patientId, setPatientId] = useState("");
  const [formData, setFormData] = useState({
        firstName:'',
        lastName:'',
        dateOfBirth:'',
        emailAddress:'',
        contactNumber:'',
        state:'',
        insurancePlan:''
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const response = await api.put(`/api/v1/hms/patient/${patientId}`, formData);
      setMessage("Patient updated successfully.");
      console.log("Updated Patient:", response.data.data);
    } catch (error) {
      console.error("Update error:", error);
      setMessage("Failed to update Patient.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Update Patient</h2>
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Patient ID"
        value={patientId}
        onChange={(e) => setPatientId(e.target.value)}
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
            name="dateOfBirth"
            type="date"
            placeholder="Date of Birth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
        /><br />
      <input
        type="text"
        name="emailAddress"
        value={formData.emailAddress}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="Email Address"
      />
      <input
        type="number"
        name="contactNumber"
        value={formData.contactNumber}
        onChange={handleChange}
        className="form-control mb-2"
        placeholder="contactNumber"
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
        Update Patient 
      </button>

      {message && <div className="alert alert-info mt-3">{message}</div>}
    </div>
  );
};

export default UpdatePatient;
