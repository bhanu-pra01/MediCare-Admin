import { useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";
import axios from 'axios'

export const DoctorContext = createContext()

const DoctorContextProvider = ({ children }) => {
    
const backendUrl = import.meta.env.VITE_BACKEND_URL
const [dToken,setDToken] = useState(localStorage.getItem('dToken') ? localStorage.getItem('dToken') : '')
const [appointments,setAppointments] = useState([])
const [docDashData,setDocDashData]=useState('')
const [profileData,setprofileData]=useState('')

const changeAvailability=async ()=>{
    try{
       const {data}=await axios.post(`${backendUrl}/api/doctor/change-availablity`,{headers:{dToken}})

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

const getProfileData = async ()=>{
  try{
        const {data} = await axios.get(`${backendUrl}/api/doctor/get-profile`,{headers:{dToken}})
        if(data.success){
            setprofileData(data.doctorProfile)
            console.log(profileData)
            console.log(data.doctorProfile)
        }
        else{
            toast.error("Error fetching Data")
        }
        
    }
    catch(err){
       toast.error("Something went wrong while fetching data")
       console.log(err)
    }
}

const getDoctorAppointments= async ()=>{

    try{
        const {data} = await axios.get(`${backendUrl}/api/doctor/get-appointment`,{headers:{dToken}})
        if(data.success){
            setAppointments(data.appointment.reverse())
            console.log(data.appointment)
        }
        else{
            toast.error(data.message)
        }
        

    }
    catch(err){
       toast.error("Something went wrong while fetching doctors list")
       console.log(err)
    }
}

const cancelAppointment = async(appointmentId)=>{
   try{
    const {data} = await axios.post(`${backendUrl}/api/doctor/cancel-appointment`, { appointmentId },{headers:{dToken}})
    if(data.success){
      toast.success(data.message);
      getDoctorAppointments();
      doctorDashboard();
    }else{
      toast.error("Error cancelling appointment");
    }

  }
  catch(err){
    toast.error("Error cancelling appointment");
    console.error("Error cancelling appointment:", err);
  }
}

const completeAppointment = async(appointmentId)=>{
   try{
    const {data} = await axios.post(`${backendUrl}/api/doctor/complete-appointment`, { appointmentId },{headers:{dToken}})
    if(data.success){
      toast.success(data.message);
      getDoctorAppointments();
    }else{
      toast.error("Error completing appointment");
    }

  }
  catch(err){
    toast.error("Error completing appointment");
    console.error("Error completing appointment:", err);
  }
}

  const doctorDashboard = async()=>{
    try{
    const {data} = await axios.get(`${backendUrl}/api/doctor/doctor-dashboard`, {headers:{dToken}})
    if(data.success){
      setDocDashData(data.dashboardData)
    }else{
      toast.error("Error fetching Data");
    }
    }
    catch(err){
    toast.error("Error cancelling appointment");
    console.error("Error cancelling appointment:", err);
  }
  }
  


    const value = {
        backendUrl,
        dToken,
        setDToken,
        appointments,
        getDoctorAppointments,
        cancelAppointment,
        completeAppointment,
        docDashData,
        doctorDashboard,
        profileData,
        setprofileData,
        getProfileData,
        changeAvailability
    }

    return (
        <DoctorContext.Provider value={value}>
        {children}
        </DoctorContext.Provider>
    );

  } 


export default DoctorContextProvider;