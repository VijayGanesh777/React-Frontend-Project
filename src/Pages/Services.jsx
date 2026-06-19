import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div className="container mt-5">
      <h2>Services</h2>

      <div className="mb-3">
        <Link className="btn btn-primary me-2" to="emergency">
          Emergency
        </Link>

        <Link className="btn btn-success me-2" to="pharmacy">
          Pharmacy
        </Link>

        <Link className="btn btn-warning" to="laboratory">
          Laboratory
        </Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Services;