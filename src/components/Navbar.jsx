import { Link } from "react-router-dom";


function Navbar() {

return (

<nav className="navbar navbar-expand-lg navbar-dark bg-primary">

<div className="container">


<Link 
className="navbar-brand"
to="/"
>
🏥 CityCare
</Link>



<div className="navbar-nav">


<Link className="nav-link" to="/">
Home
</Link>


<Link className="nav-link" to="/about">
About
</Link>


<Link className="nav-link" to="/doctors">
Doctors
</Link>


<Link className="nav-link" to="/services">
Services
</Link>


<Link className="nav-link" to="/dashboard">
Appointments
</Link>


<Link className="nav-link" to="/contact">
Contact
</Link>


</div>


</div>

</nav>

);

}


export default Navbar;