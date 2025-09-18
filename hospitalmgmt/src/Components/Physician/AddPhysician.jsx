import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
 
const AddPhysician = () => {
  const navigate = useNavigate();
 
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    department: '',
    educationQualification: '',
    yearsOfExperience: '',
    state: '',
    insurancePlan: ''
  });
 
  const handleChange = (e) => {
    setFormData({
      ...formData,
[e.target.name]: e.target.value
    });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
await api.post('/api/v1/hms/physician', formData);
      alert('Physician added successfully!');
      navigate('/Getphysician'); // Or wherever you want to redirect after adding
    } catch (error) {
      console.error('Error adding physician:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };
 
  return (
    <div style={{ padding: '20px' }}>
      <h2>Add Physician</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
        /><br />
 
        <input
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
        /><br />
 
        <input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          required
        /><br />
 
        <input
          name="educationQualification"
          placeholder="Education Qualification"
          value={formData.educationQualification}
          onChange={handleChange}
          required
        /><br />
 
        <input
          name="yearsOfExperience"
          placeholder="Years of Experience"
          type="number"
          value={formData.yearsOfExperience}
          onChange={handleChange}
          required
        /><br />
 
        <input
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          required
        /><br />
 
        <input
          name="insurancePlan"
          placeholder="Insurance Plan"
          value={formData.insurancePlan}
          onChange={handleChange}
          required
        /><br />
 
        <button type="submit">Add Physician</button>
      </form>
    </div>
  );
};
 
export default AddPhysician;