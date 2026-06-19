import useFetchDoctors from "../hooks/useFetchDoctors";
import DoctorCard from "../components/DoctorCard";

function Doctors() {
  const doctors = useFetchDoctors();

  return (
    <div className="container mt-5">
      <h2>Doctors</h2>

      <div className="row">
        {doctors.map((doctor) => (
          <div className="col-md-4 mb-3" key={doctor.id}>
            <DoctorCard doctor={doctor} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctors;