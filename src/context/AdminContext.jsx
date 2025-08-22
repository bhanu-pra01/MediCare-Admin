import axios from "axios";
import { createContext, useState } from "react";
import { toast } from "react-toastify";

export const AdminContext = createContext()

const AdminContextProvider = ({ children }) => {

const [slidebar,setSlidebar]=useState(false)
const [aToken,setAToken]=useState(localStorage.getItem("adminToken") ? localStorage.getItem("adminToken") : null);
const backendUrl=import.meta.env.VITE_BACKEND_URL
const [doctors,setDoctors]=useState([])


const getAllDoctors = async () => {
    try {
     const {data}=await axios.post(`${backendUrl}/api/admin/doctors-list`,{},{headers:{aToken}})
        if(data.success){
            setDoctors(data.doctors)
            console.log(data.doctors)
        }
        else{
            toast.error(data.message)
        }

    } catch (error) { 
         toast.error("Something went wrong while fetching doctors list")
     }}

const changeAvailability=async (docId)=>{
    try{
       const {data}=await axios.post(`${backendUrl}/api/admin/change-availablity`,{docId},{headers:{aToken}})

       if(data.success){
        toast.success(data.message)
        getAllDoctors()
       }
       else{
        toast.error(data.message)
        console.log(data.error)
       }

    }
    
    catch(error){
        toast.error(data.message)
    }
}

const cancelAppointment = async (appointmentId) => {
  try{
    const {data} = await axios.post(`${backendUrl}/api/admin/cancel-appointment`, { appointmentId },{headers:{aToken}})
    if(data.success){
      toast.success("Appointment cancelled successfully");
      
    }else{
      toast.error("Error cancelling appointment");
    }

  }
  catch(err){
    toast.error("Error cancelling appointment");
    console.error("Error cancelling appointment:", err);
  }
}



    const value = {
        aToken,
        setAToken,
        backendUrl,
        getAllDoctors,
        setDoctors,
        doctors,
        changeAvailability,
        slidebar,
        cancelAppointment,
        setSlidebar
    }

    return (
        <AdminContext.Provider value={value}>
        {children}
        </AdminContext.Provider>
    );

}

export default AdminContextProvider;