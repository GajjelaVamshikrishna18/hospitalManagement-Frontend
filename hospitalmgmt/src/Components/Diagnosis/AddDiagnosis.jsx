import { useState } from "react";
import api from "../../api";
const AddDiagnosis = () => {
  const [id, setId] = useState('');

  const [diagnosis, setDiagnosis] = useState({
    symptoms: '',
    diagnosisProvided: '',
    administratedBy: '',
    dateOfDiagnosis: '',
    followUpRequired: '',
    dateOfFollowUp: '',
    billAmount: '',
    cardNumber: '',
    modeOfPayment: ''
  });

  const handleChange = (e) => {
    setDiagnosis({
      ...diagnosis,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/api/v1/hms/diagnosis/${id}`, diagnosis);
      alert('Diagnosis added successfully!');
    } catch (error) {
      console.error('Error adding Diagnosis:', error);
      alert('Error: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add Diagnosis</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="id"
          placeholder="Patient ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
        /><br />


        <input name="symptoms" placeholder="Symptoms" value={diagnosis.symptoms} onChange={handleChange} required /><br />
        <input name="diagnosisProvided" placeholder="Diagnosis Provided" value={diagnosis.diagnosisProvided} onChange={handleChange} required /><br />
        <input name="administratedBy" placeholder="Administrated By" value={diagnosis.administratedBy} onChange={handleChange} required /><br />
        <input type="date" name="dateOfDiagnosis" value={diagnosis.dateOfDiagnosis} onChange={handleChange} required /><br />
        <input name="followUpRequired" placeholder="Follow Up Required" value={diagnosis.followUpRequired} onChange={handleChange} required /><br />
        <input type="date" name="dateOfFollowUp" value={diagnosis.dateOfFollowUp} onChange={handleChange} required /><br />
        <input type="number" step="0.01" name="billAmount" placeholder="Bill Amount" value={diagnosis.billAmount} onChange={handleChange} required /><br />
        <input type="text" name="cardNumber" placeholder="Card Number" value={diagnosis.cardNumber} onChange={handleChange} required /><br />
        <input type="text" name="modeOfPayment" placeholder="Mode of Payment" value={diagnosis.modeOfPayment} onChange={handleChange} required /><br />
        <button type="submit">Add Diagnosis</button>
      </form>
    </div>
  );
};

export default AddDiagnosis;
