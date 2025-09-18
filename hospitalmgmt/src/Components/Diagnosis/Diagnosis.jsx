import React from 'react';
import { Link } from 'react-router-dom';
import './Diagnosis.css';

const Diagnosis = () => {
  return (
    <div className="Diagnosis-home-container">
      <h2>👨 Diagnosis Services</h2> 
      <p>Select an operation below:</p>
      <div className="Diagnosis-services">
        <Link to="/GetDiagnosis" className="service-link">Get Diagnosis</Link>
        <Link to="/AddDiagnosis" className="service-link">Add New Diagnosis</Link>
      </div>
    </div>
  );
};

export default Diagnosis;
