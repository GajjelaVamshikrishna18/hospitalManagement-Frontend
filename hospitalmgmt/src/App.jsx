import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Home from './Components/Home';
import Physician from './Components/Physician/Physician'
import GetPhysician from './Components/Physician/GetPhysician'
import AddPhysician from './Components/Physician/AddPhysician';
import Admin from './Components/Admin/Admin'
import RegisterAdmin from './Components/Admin/RegisterAdmin';
import LoginAdin from './Components/Admin/LoginAdin';
import { useState } from 'react';
import DeletePhysician from './Components/Physician/DeletePhysician';
import UpdatePhysician from './Components/Physician/UpdatePhysician';
import Patient from './Components/Patient/Patient';
import AddPatient from './Components/Patient/AddPatient';
import GetAllPatients from './Components/Patient/GetAllPatients';
import GetPatientById from './Components/Patient/GetPatientById';
import GetPatientByCriteria from './Components/Patient/GetPatientByCriteria';
import DeletePatient from './Components/Patient/DeletePatient';
import UpdatePatient from './Components/Patient/UpdatePatient';
import Diagnosis from './Components/Diagnosis/Diagnosis';
import AddDiagnosis from './Components/Diagnosis/AddDiagnosis';
import GetDiagnosis from './Components/Diagnosis/GetDiagnosis';
function App() {
  const[isLoggedIn,setIsLoggedin] =useState(!!localStorage.getItem("token"));
  return (
    <>
      <Router>
            <Routes>
                <Route path='/' element={<Home/>}/>  
                
                <Route path='/Admin' element={<Admin/>} />
                <Route path='/RegisterAdmin'element={<RegisterAdmin/>}/>
                <Route path='/LoginAdin' element={<LoginAdin onLogin={()=>setIsLoggedin(true)} />}/>
  
                <Route path="/physician" element={<Physician/>} />        
                <Route path="/Getphysician" element={<GetPhysician />} />
                <Route path='/AddPhysician' element={<AddPhysician/>}/>
                <Route path='/DeletePhysician' element={<DeletePhysician/>} />
                <Route path='/UpdatePhysician' element={<UpdatePhysician/>} />

                <Route path='/Patient' element={<Patient/>} />
                <Route path='/AddPatient' element={<AddPatient/>} />
                <Route path='/GetAllPatients' element={<GetAllPatients/>} />
                <Route path='/GetPatientById' element={<GetPatientById/>} />
                <Route path='/GetPatientByCriteria' element={<GetPatientByCriteria/>} />
                <Route path='/DeletePatient' element={<DeletePatient/>} />
                <Route path='/UpdatePatient' element={<UpdatePatient/>} />

                <Route path='/Diagnosis' element={<Diagnosis/>} />
                <Route path='/AddDiagnosis' element={<AddDiagnosis/>} />
                <Route path='/GetDiagnosis' element={<GetDiagnosis/>} />
            </Routes>
          </Router>
    </>
  )
}

export default App
