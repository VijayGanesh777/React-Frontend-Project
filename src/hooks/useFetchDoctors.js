import { useEffect, useState } from "react";


function useFetchDoctors() {

  const [doctors, setDoctors] = useState([]);


  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => setDoctors(data));

  }, []);


  return doctors;
}


export default useFetchDoctors;