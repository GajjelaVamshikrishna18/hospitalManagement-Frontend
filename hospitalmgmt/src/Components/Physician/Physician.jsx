import React from 'react';
import { Link } from 'react-router-dom';
import './Physician.css';

const Physician = () => {
  return (
    <div className="physician-home-container">
      <h2>👨‍⚕️ Physician Services</h2> 
      <p>Select an operation below:</p>
      <div className="physician-services">
        <Link to="/GetPhysician"    className="service-link">View Physicians</Link>
        <Link to="/AddPhysician"    className="service-link">Add New Physician</Link>
        <Link to="/UpdatePhysician" className="service-link">Update Physician</Link>
        <Link to="/DeletePhysician" className="service-link">Delete Physician</Link>
      </div>
    </div>
  );
};

export default Physician;
