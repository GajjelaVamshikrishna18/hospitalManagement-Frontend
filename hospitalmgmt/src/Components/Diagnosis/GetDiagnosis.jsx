import React, { useState } from "react";
import api from "../../api"; // Adjust path as needed

const DiagnosisList = () => {
  const [patientId, setPatientId] = useState("");
  const [diagnoses, setDiagnoses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async () => {
    if (!patientId || isNaN(patientId)) {
      alert("Please enter a valid numeric Patient ID.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await api.get(`/api/v1/hms/diagnosis/${patientId}`);
      setDiagnoses(response.data.data); // Accessing the `data` array inside the response
    } catch (err) {
      setError("Failed to fetch diagnoses.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>View Diagnoses</h2>

      <input
        type="number"
        placeholder="Enter Patient ID"
        value={patientId}
        onChange={(e) => setPatientId(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px" }}
      />
      <button onClick={handleFetch}>Fetch Diagnoses</button>

      {loading && <p>Loading diagnoses...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {diagnoses.length > 0 ? (
        diagnoses.map((diagnosis) => (
          <div
            key={diagnosis.id}
            style={{
              marginTop: "20px",
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9"
            }}
          >
            <p>Symptoms: {diagnosis.symptoms}</p>
            <p>Diagnosis Provided: {diagnosis.diagnosisProvided}</p>
            <p>Administrated By: {diagnosis.administratedBy}</p>
            <p>Date of Diagnosis: {diagnosis.dateOfDiagnosis}</p>
            <p>Follow Up Required: {diagnosis.followUpRequired ? "Yes" : "No"}</p>
            <p>Date of Follow Up: {diagnosis.dateOfFollowUp}</p>
            <p>Bill Amount: ₹{diagnosis.billAmount}</p>
            <p>Card Number: {diagnosis.cardNumber}</p>
            <p>Mode of Payment: {diagnosis.modeOfPayment}</p>
          </div>
        ))
      ) : (
        !loading && <p>No diagnoses found for this patient.</p>
      )}
    </div>
  );
};

export default DiagnosisList;
