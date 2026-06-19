import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Doctors from "./Pages/Doctors";
import DoctorDetails from "./Pages/DoctorDetails";
import Contact from "./Pages/Contact";
import Dashboard from "./Pages/Dashboard";

import Services from "./Pages/Services";
import Emergency from "./Pages/services/Emergency";
import Pharmacy from "./Pages/services/Pharmacy";
import Laboratory from "./Pages/services/Laboratory";

import { HospitalProvider } from "./context/HospitalContext";


function App() {
  return (
    <HospitalProvider>

      <BrowserRouter>

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route 
            path="/about" 
            element={<About />} 
          />

          <Route 
            path="/doctors" 
            element={<Doctors />} 
          />

          <Route 
            path="/doctor/:id" 
            element={<DoctorDetails />} 
          />

          <Route 
            path="/contact" 
            element={<Contact />} 
          />

          <Route 
            path="/dashboard" 
            element={<Dashboard />} 
          />


          <Route 
            path="/services" 
            element={<Services />}
          >

            <Route 
              path="emergency" 
              element={<Emergency />} 
            />

            <Route 
              path="pharmacy" 
              element={<Pharmacy />} 
            />

            <Route 
              path="laboratory" 
              element={<Laboratory />} 
            />

          </Route>


        </Routes>


        <Footer />


      </BrowserRouter>

    </HospitalProvider>
  );
}


export default App;