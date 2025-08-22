import { useContext, useState } from "react";

import Login from "./pages/Login.jsx";
import { ToastContainer, toast } from 'react-toastify';
import { AdminContext } from "./context/AdminContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Slidebar from "./components/Slidebar.jsx";
import { Routes, Route } from 'react-router-dom';

import Dashboard from "./pages/Admin/Dashboard.jsx";
import AllAppointments from "./pages/Admin/AllAppointments.jsx";
import AddDoctor from "./pages/Admin/AddDoctor.jsx";
import Doctorlist from "./pages/Admin/Doctorlist.jsx";
import PatientList from "./pages/Admin/PatientList.jsx";
import { DoctorContext } from "./context/DoctorContext.jsx";
import DoctorDashboard from "./pages/Doctor/DoctorDashboard.jsx";
import DoctorAppointment from "./pages/Doctor/DoctorAppointment.jsx";
import DoctorProfile from "./pages/Doctor/DoctorProfile.jsx";

function App() {

  const {aToken}=useContext(AdminContext)
  const {dToken} = useContext(DoctorContext)

  return aToken || dToken ? (
    <div className="bg-[#F8F9FD">
      <ToastContainer/>
      <Navbar/>
      <div className="flex items-start">
         <Slidebar/>
         <Routes>
           
            {/* Admin Routes */}
            <Route path="/" element={<></>}/>
            <Route path="/admin-dashboard" element={<Dashboard/>}/>
            <Route path="/all-appointments" element={<AllAppointments/>}/>
            <Route path="/add-doctor" element={<AddDoctor/>}/>
            <Route path="/doctors-list" element={<Doctorlist/>}/>
            <Route path="/patient-list" element={<PatientList/>}/>
             
            {/* doctor Routes */}

            <Route path="/doctor-dashboard" element={<DoctorDashboard/>}/>
            <Route path="/doctor-appointment" element={<DoctorAppointment/>}/>
            <Route path="/doctor-profile" element={<DoctorProfile/>}/>
            

         </Routes>
      </div>
    </div>
  ) : (
    <>
    <Login />
    <ToastContainer/>

    </>
  );
}

export default App;
