import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { LucidePiggyBank, ShieldUser, Calendar, X } from 'lucide-react'

function DoctorDashboard() {

const {docDashData,doctorDashboard,dToken,cancelAppointment,profileData} = useContext(DoctorContext)
const {getProfileData}= useContext(DoctorContext)


useEffect(()=>{
  if(dToken){
    doctorDashboard()
     getProfileData()
   
  }
},[dToken])
  return (
    <div className=" w-[80%] mx-auto bg-gray-50  p-6">
      {/* Stats Cards */}
      {
        dToken ? 
        <p className='font-medium text-sm text-black text-center'>Welcome <span className='text-purple-500 text-sm font-medium'>{profileData.name}</span></p> : ''
      }
      <div className="grid grid-cols-3 gap-4 mb-8">
        {/* Earning Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-15 h-15 bg-blue-100 rounded-full flex items-center justify-center">
              <LucidePiggyBank className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900"> INR {docDashData ?  docDashData.earning : "-"}</div>
          <div className="text-sm text-gray-500">Earning</div>
        </div>

        {/* Appointments Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-15 h-15 bg-purple-100 rounded-full flex items-center justify-center">
              <Calendar className="w-8 h-8 text-purple-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{docDashData ? docDashData.appointments : "-"}</div>
          <div className="text-sm text-gray-500">Appointments</div>
        </div>

        {/* Patients Card */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="w-15 h-15 bg-orange-100 rounded-full flex items-center justify-center">
              <ShieldUser className="w-8 h-8 text-orange-600" />
            </div>
          </div>
          <div className="text-2xl font-bold text-gray-900">{docDashData ? docDashData.patients : "-"}</div>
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

        <div className="divide-y divide-gray-50 px-3.5">
          {docDashData.latestAppointments && docDashData.latestAppointments.length > 0 ? (
            docDashData.latestAppointments.map((appointment) => (
              <div key={appointment.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                    <img 
                      src={appointment.userData.image} 
                      alt={appointment.userData.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {appointment.userData.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {appointment.slotDate} , {appointment.slotTime}
                    </div>
                  </div>
                </div>
                {
                      appointment.cancelled ?
                      <p className='text-red-400 text-sm font-bold'>Cancelled</p> : appointment.isCompleted ? <p className='text-green-400 text-sm font-bold'>Completed</p> :
                      <div className='flex items-center space-x-2'>
                        <button 
                        onClick={()=>cancelAppointment(appointment._id)}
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

export default DoctorDashboard
