import { useState } from "react"
import api from "../../api";
const AddPatient = () =>{

    const [formData,setFormData]= useState({
        firstName:'',
        lastName:'',
        dateOfBirth:'',
        emailAddress:'',
        contactNumber:'',
        state:'',
        insurancePlan:''
    })

    const handleChange = (e) => {
    setFormData({
      ...formData,
        [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/v1/hms/patient', formData);
      alert('Patient added successfully!');
    } catch (error) {
      console.error('Error adding patient:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };
    
    return(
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
            name="dateOfBirth"
            type="date"
            placeholder="Date of Birth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
        /><br />

        <input
            name="emailAddress"
            placeholder="email Address"
            value={formData.emailAddress}
            onChange={handleChange}
            required
        /><br />

        <input
            name="contactNumber"
            placeholder="contact Number"
            value={formData.contactNumber}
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
    )
}
export default AddPatient