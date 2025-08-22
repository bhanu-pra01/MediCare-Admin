import React from 'react'
import { Cross, CrosshairIcon, CrossIcon, X } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useEffect,useState } from 'react';
import { useContext } from 'react';
import Loading from '../../components/Loading'; // Import  Loading component

import { AdminContext } from '../../context/AdminContext';

function AllAppointments() {

  const {backendUrl,aToken,cancelAppointment}=useContext(AdminContext)
    const [isLoading, setIsLoading] = useState(true) // Add loading state
const [appointments, setAppointments] = React.useState([]);

const fetchallAppointment= async()=>{
  try{
    setIsLoading(true)
    const {data}= await axios.get(`${backendUrl}/api/admin/get-all-appointments`,
        { headers: {aToken} })
        console.log(data)
        if(data.success){
          setAppointments(data.appointments);
        }
  }
  catch(err){
    toast.error("Error fetching appointments");
    console.error("Error fetching appointments:", err);
  }
  finally{
     setIsLoading(false) // Set loading to false when done (success or error)
  }
}



useEffect(()=>{
  fetchallAppointment();
},[])

if(isLoading) {
  return (
    <div className="w-[60%] mx-auto p-6 flex items-center justify-center min-h-[90vh]">
      <Loading />
    </div> 
     )
}
  return (
   <div className="bg-gray-50 p-6 rounded-lg shadow-sm w-full ml-7 mr-7 mx-auto h-[90vh] flex flex-col">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">All Appointments</h2>
      
      <div className="flex-1 overflow-auto">
        <div className="h-full overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">#</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Patient</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Department</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Age</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date & Time</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Doctor</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Fees</th>
                <th className="w-10"></th>
              </tr>
            </thead>
           
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment._id} className="border-b border-gray-100 hover:bg-gray-50 h-2.5">
                  <td className="py-4 px-4 text-sm text-gray-900">{appointment._id}</td>
                  
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={appointment.userData.image} 
                        alt=''
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm text-gray-900">{appointment.userData.name}</span>
                    </div>
                  </td>
                  
                  <td className="py-4 px-4 text-sm text-gray-600">{appointment.docData.specialty}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">{appointment.userData.age}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{appointment.slotDate} , {appointment.slotTime}</td>
                  
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={appointment.docData.image} 
                        alt=''
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm text-gray-900">{appointment.docData.name}</span>
                    </div>
                  </td>
                  
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">$ {appointment.amount}</td>
                  
                  <td className="py-4 px-4">
                   {
                      appointment.cancelled ?
                      <p className='text-red-400 text-sm font-bold'>Cancelled</p> : appointment.isCompleted ? <p className='text-green-400 text-sm font-bold'>Completed</p> :
                      <div className='flex items-center space-x-2'>
                        <button 
                        onClick={()=>{
                          cancelAppointment(appointment._id)
                          fetchallAppointment()
                        }}
                          className={`text-red-500 transition-colors p-1`}>
                          <X className='cursor-pointer' size={22} />
                        </button>
                      </div>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AllAppointments