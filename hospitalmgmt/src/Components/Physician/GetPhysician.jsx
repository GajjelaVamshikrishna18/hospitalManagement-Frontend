import React, { useState } from "react";
import api from '../../api';
import axios from "axios";

const GetPhysician = () => {
  const [criteria, setCriteria] = useState({
    state: "",
    department: "",
    insurancePlan: ""
  });
  const [physicians, setPhysicians] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setCriteria({ ...criteria, [e.target.name]: e.target.value });
  };

  const fetchPhysicians = async () => {
    try {
      const params = {};
      if (criteria.state) params.state = criteria.state;
      if (criteria.department) params.department = criteria.department;
      if (criteria.insurancePlan) params.insurancePlan = criteria.insurancePlan;

      const response = await api.get("/api/v1/hms/physician/criteria", { params });
      setPhysicians(response.data.data);
      setError("");
    } catch (err) {
      console.error("Error fetching physicians:", err);
      setError("No physicians found or an error occurred.");
      setPhysicians([]);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Search Physicians</h2>
      <div className="mb-3">
        <input
          type="text"
          name="state"
          value={criteria.state}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="State"
        />
        <input
          type="text"
          name="department"
          value={criteria.department}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Department"
        />
        <input
          type="text"
          name="insurancePlan"
          value={criteria.insurancePlan}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="Insurance Plan"
        />
        <button className="btn btn-primary" onClick={fetchPhysicians}>
          Search
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {physicians.length > 0 && physicians.map((physician) => (
        <div className="card mt-3" key={physician.physicianId}>
          <div className="card-body">
            <h5>{physician.firstName} {physician.lastName}</h5>
            <p>Department: {physician.department}</p>
            <p>State: {physician.state}</p>
            <p>educationQualification: {physician.educationQualification}</p>
            <p>Experience: {physician.yearsOfExperience}</p>
            <p>insurancePlan: {physician.insurancePlan}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GetPhysician;
