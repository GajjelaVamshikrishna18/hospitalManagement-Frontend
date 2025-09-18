import { useState } from "react"
import api from "../../api";

const GetPatientById = () =>{

    const [id,setid]=useState('');
    const [patients,setpatients]=useState(null);
    const [error,setError] = useState("");

    const fetchPatient = async() =>{
        try{
            const response = await api.get(`/api/v1/hms/patient/${id}`);
            setpatients(response.data.data);
        }
        catch(err){
            console.error("Error fetching Patients:", err);
            setError("Patients not found or an error occurred.");
            setpatients(null);
        }
    };
    
    return (
    <div className="container mt-4">
      <h2 className="mb-3">Get Patients by ID</h2>
      <div className="mb-3">
        <input
          type="text"
          value={id}
          onChange={(e) => setid(e.target.value)}
          className="form-control mb-2"
          placeholder="Enter Patient ID"
        />
        <button className="btn btn-primary" onClick={fetchPatient}>
          Search
        </button>
      </div>
 
      {error && <div className="alert alert-danger">{error}</div>}
 
      {patients && (
        <div className="card mt-3">
          <div className="card-body">
            <h5>{patients.firstName} {patients.lastName}</h5>
            <p>Date Of Birth: {patients.dateOfBirth}</p>
            <p>Email: {patients.emailAddress}</p>
            <p>Contact number: {patients.contactNumber}</p>
            <p>State: {patients.state}</p>
            <p>insurance Plan: {patients.insurancePlan}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default GetPatientById;