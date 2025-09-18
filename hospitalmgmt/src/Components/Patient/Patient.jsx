import { Link } from "react-router-dom";

const Patient = () =>{
    return(
        <div className="patient-home-container">
              <h2> Patient Services</h2> 
              <p>Select an operation below:</p>
              <div className="patient-services">
                <Link to="/AddPatient" className="service-link">Add New Patient</Link>
                <Link to="/GetAllPatients" className="service-link">View All Patient</Link>
                <Link to="/GetPatientById" className="service-link">Get Patient by Id</Link>
                <Link to="/GetPatientByCriteria" className="service-link">Get Patient by Criteria</Link>
                <Link to="/DeletePatient" className="service-link">Delete Patient</Link>
                <Link to="/UpdatePatient" className="service-link">Update Patient</Link>                
              </div>
            </div>  
    );
};

export default Patient
     