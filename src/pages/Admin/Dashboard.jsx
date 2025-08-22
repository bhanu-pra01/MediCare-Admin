import React from 'react'
import { Calendar, Users, UserCheck, X } from 'lucide-react';
import { useContext } from 'react';
import { AdminContext } from '../../context/AdminContext';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import axios from 'axios';
import Loading from '../../components/Loading'; // Import  Loading component

function Dashboard() {

  const {backendUrl,aToken,cancelAppointment}=useContext(AdminContext)
  const [dashboardData, setDashboardData] = useState({});
  const [isLoading, setIsLoading] = useState(true) // Add loading state
  
const adminDashboard= async ()=>{

  try{
    setIsLoading(true) // Set loading to true when starting fetch
    const {data} = await axios.get(`${backendUrl}/api/admin/admin-dashboard`, { headers: { aToken } })
    if(data.success){
      setDashboardData(data.dashboardData)
    }
  }
  catch(err){
    toast.error("Error fetching Data")
    console.log(err)
  }
  finally{
    setIsLoading(false) // Set loading to false when done (success or error)
  }
}


useEffect(()=>{
   adminDashboard()
},[aToken])

// Show loading component while data is being fetched
if(isLoading) {
  return (
    <div className="w-[60%] mx-auto  p-6 flex items-center justify-center min-h-[90vh]">
      <Loading />
    </div>
  )
}

  return (
  
   <div className=" w-[80%] mx-auto bg-gray-50  p-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {/* Doctors Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{dashboardData ? dashboardData.doctors : "-"}</div>
          <div className="text-sm text-gray-500">Doctors</div>
        </div>

        {/* Appointments Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{dashboardData ? dashboardData.appointments : "-"}</div>
          <div className="text-sm text-gray-500">Appointments</div>
        </div>

        {/* Patients Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{dashboardData ? dashboardData.users : "-"}</div>
          <div className="text-sm text-gray-500">Patients</div>
        </div>
      </div>

      {/* Latest Appointment Section */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center">
            <Calendar className="w-5 h-5 text-gray-600 mr-2" />
            <span className="font-semibold text-gray-900">Latest Appointment</span>
          </div>
        </div>

        <div className="divide-y divide-gray-50 px-3.5 ">
          {dashboardData.latestAppointment && dashboardData.latestAppointment.length > 0 ? (
            dashboardData.latestAppointment.map((appointment) => (
              <div key={appointment.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                    <img 
                      src={appointment.docData.image} 
                      alt={appointment.docData.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {appointment.docData.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {appointment.slotDate}
                    </div>
                  </div>
                </div>
                {
                      appointment.cancelled ?
                      <p className='text-red-400 text-sm font-bold'>Cancelled</p> : appointment.isCompleted ? <p className='text-green-400 text-sm font-bold'>Completed</p> :
                      <div className='flex items-center space-x-2'>
                        <button 
                        // onClick={()=>cancelAppointment(appointment._id)}
                        onClick={()=>{
                          cancelAppointment(appointment._id)
                          adminDashboard()
                        }}
                          className={`text-red-500 transition-colors p-1`}>
                          <X className='cursor-pointer' size={22} />
                        </button>
                      </div>
                    }
              </div>
            ))
          ) : (
            <div className="p-4 text-center text-gray-500">
              No appointments found
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard