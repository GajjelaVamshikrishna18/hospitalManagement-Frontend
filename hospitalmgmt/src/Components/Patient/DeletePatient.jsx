import { useState } from "react"
import api from "../../api"
const DeletePatient = ()=>
{
    const [id,setid]=useState('')
    const [patient,setpatient]=useState([])
    const [message, setMessage] = useState("");

    const handleDelete = async () => {
        try {
        await api.delete(`/api/v1/hms/patient/${id}`);
        setMessage("Patient deleted successfully.");
        } catch (error) {
        console.error("Delete error:", error);
        setMessage("Failed to delete Patient. Please check the ID.");
        }
    }
  
    return(
        <div>
            <h2>Delete Physician</h2>
            <input
                type="text"
                className="form-control mb-2"
                placeholder="Enter Physician ID"
                value={id}
                onChange={(e) => setid(e.target.value)}
            />
            <button className="btn btn-danger" onClick={handleDelete}>
                Delete
            </button>
            {message && <div className="alert alert-info mt-3">{message}</div>}
        </div>
    )
}
export default DeletePatient;