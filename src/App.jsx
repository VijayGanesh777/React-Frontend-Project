import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import DoctorDetails from "./pages/DoctorDetails";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";

import Services from "./pages/Services";
import Emergency from "./pages/services/Emergency";
import Pharmacy from "./pages/services/Pharmacy";
import Laboratory from "./pages/services/Laboratory";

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