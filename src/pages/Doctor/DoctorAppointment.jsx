import React, { useEffect,useContext } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { Clock, X, CircleCheckBig } from 'lucide-react'
function DoctorAppointment() {

    const {dToken,setDToken,getDoctorAppointments,appointments,cancelAppointment,
        completeAppointment} = useContext(DoctorContext)
    
    useEffect(()=>{
        if(dToken){
            getDoctorAppointments()
        }
    },[dToken])


  return (
    
      <div className="bg-gray-50 p-8 rounded-lg shadow-sm w-full  mx-auto h-[90vh] flex flex-col">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">All Appointments</h2>
      
      <div className="flex-1 overflow-auto">
        <div className="h-full overflow-y-auto overflow-x-scroll">
          <table className="w-full">
            <thead className="sticky top-0 bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">#</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Patient</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Age</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Phone</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date & Time</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Payment Method</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Payment Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Fees</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Action</th>
                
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
                  
                  <td className="py-4 px-4 text-sm text-gray-900">{appointment.userData.age}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">{appointment.userData.phone}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{appointment.slotDate} , {appointment.slotTime}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{appointment.payment ? 'Online' : "Cash" }</td>
                  {/* <td className="py-4 px-4 text-sm text-gray-600">{ !appointment.payment ? <Clock size={17} className='text-red-500'/> : <span className='text-green-500'>Paid</span> }</td> */}
                  <td className="py-4 px-4 text-sm text-gray-600">{ appointment.payment || appointment.isCompleted ?  <span className='text-green-500'>Paid</span> :<Clock size={17} className='text-red-500'/>  }</td>
                  <td className="py-4 px-4 text-sm font-medium text-gray-900">{appointment.amount}</td>
                  <td className="py-4 px-4">
                    {
                      appointment.cancelled ?
                      <p className='text-red-400 text-sm font-bold'>Cancelled</p> : appointment.isCompleted ? <p className='text-green-400 text-sm font-bold'>Completed</p> :
                      <div className='flex items-center space-x-2'>
                        <button 
                        onClick={()=>cancelAppointment(appointment._id)}
                          className={`text-red-500 transition-colors p-1`}>
                          <X className='cursor-pointer' size={22} />
                        </button>
                        <button 
                        onClick={()=>completeAppointment(appointment._id)}
                          className={`text-green-500 transition-colors p-1`}>
                          <CircleCheckBig className='cursor-pointer' size={22} />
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

export default DoctorAppointment
