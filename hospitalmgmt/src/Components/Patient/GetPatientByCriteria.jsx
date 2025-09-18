import React from "react"
import api from "../../api"
import { useState } from "react"
const GetPatientByCriteria =()=>{
    const [criteria,setCriteria]=useState(
        {
            id:'',
            firstName:'',
            lastName:''
        }
    )
    const [patients,setpatients]=useState([])
    const [error,setError] = useState("");
    const handleChange = (e) => {
    setCriteria({ ...criteria, [e.target.name]: e.target.value });
  };

   const fetchPatients = async () => {
    try {
      const params = {};
      if (criteria.id) params.id = criteria.id;
      if (criteria.firstName) params.firstName = criteria.firstName;
      if (criteria.lastName) params.lastName = criteria.lastName;

      const response = await api.get("/api/v1/hms/patient/criteria", { params });
      setpatients(response.data.data);
      setError("");
    } catch (err) {
      console.error("Error fetching patients:", err);
      setError("No patients found or an error occurred.");
      setpatients([]);
    }
  };
    return(
        <div className="container mt-4">
      <h2 className="mb-3">Search Patients</h2>
      <div className="mb-3">
        <input
          type="text"
          name="id"
          value={criteria.id}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="id"
        />
        <input
          type="text"
          name="firstName"
          value={criteria.firstName}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="firstName"
        />
        <input
          type="text"
          name="lastName"
          value={criteria.lastName}
          onChange={handleChange}
          className="form-control mb-2"
          placeholder="lastName"
        />
        <button className="btn btn-primary" onClick={fetchPatients}>
          Search
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {patients.length > 0 && patients.map((patient) => (
  <div className="card mt-3" key={patient.id}>
    <div className="card-body">
      <h5>{patient.firstName} {patient.lastName}</h5>
      <p>dateOfBirth: {patient.dateOfBirth}</p>
      <p>email: {patient.emailAddress}</p>
      <p>contactNumber: {patient.contactNumber}</p>
      <p>state: {patient.state}</p>
      <p>insurancePlan: {patient.insurancePlan}</p>
    </div>
  </div>
))}
    </div>
    )
}
export default GetPatientByCriteria