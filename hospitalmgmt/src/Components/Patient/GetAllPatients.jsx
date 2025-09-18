import api from "../../api"
import { useEffect, useState } from "react"
const GetAllPatients = () =>{
    const  [patients,setpatients]=useState([]);

    useEffect(()=>
{
    loadPatients();
},[]);

const loadPatients = async () =>{
    const result = await api.get("api/v1/hms/patient/all");
    console.log(result);  
    setpatients(result.data.data);
}

    return(
        <div className="container">
        <div className="py-4">
            <table className="table border shadow">
                <thead>
                    <tr>
                    <th scope="col">id</th>
                    <th scope="col">FirstName</th>
                    <th scope="col">LastName</th>
                    <th scope="col">Date of Birth</th>
                    <th scope="col">emailAddress</th>
                    <th scope="col">contactNumber</th>
                    <th scope="col">State</th>
                    <th scope="col">insurancePlan</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        patients.map((patients,index) =>(
                        <tr>
                            <th>{patients.id}</th>
                            <td>{patients.firstName}</td>
                            <td>{patients.lastName}</td>
                            <td>{patients.dateOfBirth}</td>
                            <td>{patients.emailAddress}</td>
                            <td>{patients.contactNumber}</td>
                            <td>{patients.state}</td>
                            <td>{patients.insurancePlan}</td>
                        </tr>))
                    }
                </tbody>
            </table>
        </div>
    </div>
    )
}

export default GetAllPatients