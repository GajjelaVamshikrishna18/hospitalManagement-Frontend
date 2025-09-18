import react from 'react'
import { Link } from 'react-router-dom';

const Admin =()=>{
    return (
    <div className="Admin-home-container">
      <h2> Admin Services</h2> 
      <p>Select an operation below:</p>
      <div className="Admin-services">
        <Link to="/RegisterAdmin" className="service-link">Register Admin</Link>
        <Link to="/LoginAdin" className="service-link">Login Admin</Link>
      </div>
    </div>
    )
}

export default Admin