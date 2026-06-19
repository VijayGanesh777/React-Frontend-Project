import { useParams } from "react-router-dom";

function DoctorDetails() {
  const { id } = useParams();

  return (
    <div className="container mt-5">
      <h2>Doctor Details</h2>

      <div className="card p-4">
        <h4>Doctor ID: {id}</h4>
        <p>Specialist Information</p>
        <p>Contact Details</p>
      </div>
    </div>
  );
}

export default DoctorDetails;