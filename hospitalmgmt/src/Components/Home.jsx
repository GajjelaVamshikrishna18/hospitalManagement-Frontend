import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <nav className="home-nav">
        <Link to="/Patient" className="nav-link">Manage Patients</Link>
        <Link to="/Physician" className="nav-link">Manage Physicians</Link>
        <Link to="/Admin" className="nav-link">Manage Users</Link> 
        <Link to="/Diagnosis" className='nav-link'>Manage Diagnosis</Link>

      </nav>
      <header className="home-header">
        <h1>🏥 Hospital Management System</h1>
        <p>Welcome to the Admin Dashboard</p>
      </header>

      <section className="home-description">
        <img src="/Hospital_management_Background.webp" alt="Hospital" className="home-image" />
        <p>
          This system helps hospital administrators manage patient records, schedule appointments,
          and coordinate staff efficiently. Designed for ease of use and reliability, it streamlines
          hospital operations and improves patient care.
        </p>
      </section>
    </div>
  );
};

export default Home;
