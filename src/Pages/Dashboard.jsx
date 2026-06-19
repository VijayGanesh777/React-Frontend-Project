import { useContext, useState } from "react";
import { HospitalContext } from "../context/HospitalContext";

function Dashboard() {
  const { state, dispatch } = useContext(HospitalContext);

  const [name, setName] = useState("");

  const addAppointment = () => {
    if (!name) return;

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        patient: name
      }
    });

    setName("");
  };

  return (
    <div className="container mt-5">
      <h2>Appointments</h2>

      <input
        className="form-control mb-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Patient Name"
      />

      <button
        className="btn btn-success mb-3"
        onClick={addAppointment}
      >
        Add Appointment
      </button>

      {state.appointments.length === 0 ? (
        <p>No Appointments</p>
      ) : (
        state.appointments.map((item) => (
          <div
            key={item.id}
            className="card p-2 mb-2 d-flex flex-row justify-content-between"
          >
            <span>{item.patient}</span>

            <button
              className="btn btn-danger btn-sm"
              onClick={() =>
                dispatch({
                  type: "DELETE",
                  payload: item.id
                })
              }
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;