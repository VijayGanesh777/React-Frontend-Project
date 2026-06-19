import { Link } from "react-router-dom";


function DoctorCard({doctor}) {


return (

<div className="card shadow p-3">


<div className="text-center">

<div 
style={{
fontSize:"50px"
}}
>
👨‍⚕️
</div>


<h4>
{doctor.name}
</h4>


<p>
Specialist Doctor
</p>


<p>
📧 {doctor.email}
</p>


</div>


<Link

className="btn btn-primary"

to={`/doctor/${doctor.id}`}

>

Book Appointment

</Link>


</div>

);

}


export default DoctorCard;