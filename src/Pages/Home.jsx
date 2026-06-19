import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* Hero */}
      <section className="bg-primary text-white p-5">
        <div className="container">

          <h1>
            Welcome to CityCare Hospital
          </h1>

          <p className="lead">
            Quality healthcare with modern technology
            and experienced doctors.
          </p>

          <Link
            className="btn btn-light"
            to="/doctors"
          >
            Find Doctors
          </Link>

        </div>
      </section>


      {/* Features */}
      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Our Services
        </h2>


        <div className="row">


          <div className="col-md-4">
            <div className="card p-4 shadow">

              <h3>Emergency</h3>

              <p>
                24/7 emergency medical assistance
                with trained staff.
              </p>

            </div>
          </div>



          <div className="col-md-4">

            <div className="card p-4 shadow">

              <h3>Specialists</h3>

              <p>
                Experienced doctors from multiple
                departments.
              </p>

            </div>

          </div>




          <div className="col-md-4">

            <div className="card p-4 shadow">

              <h3>Laboratory</h3>

              <p>
                Advanced testing and diagnosis
                facilities.
              </p>

            </div>

          </div>


        </div>


      </div>



      {/* About */}
      <div className="container mt-5">

        <div className="card p-4">

          <h2>
            Why Choose Us?
          </h2>

          <ul>

            <li>Experienced doctors</li>

            <li>Modern equipment</li>

            <li>Affordable treatment</li>

            <li>Online appointment booking</li>

          </ul>

        </div>

      </div>


    </div>
  );
}


export default Home;