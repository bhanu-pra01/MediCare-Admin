import React, { useEffect,useContext,useState } from 'react'
import { AdminContext } from '../../context/AdminContext'


function Doctorlist() {


const {getAllDoctors, doctors, aToken,changeAvailability} = useContext(AdminContext)

useEffect(() => {
    if (aToken) {
        getAllDoctors()
    }
}, [aToken])


  return (
    <div>
       <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-lg font-medium text-gray-900">Add Doctor</h2>
      </div>
        <div className="flex flex-wrap gap-x-8 flex-start gap-y-10  py-4 px-2 overflow-y-scroll   max-h-[80vh] ml-10">
          {doctors.map((item, index) => {
            return (
              <div 
                // onClick={() => Navigate(`/appointment/${item._id}`)}
                key={index}
                className="border-[#C9D8FF] border-[1px] rounded-lg w-fit hover:scale-105 duration-150 transition-all cursor-pointer  "
              >
                <div className="bg-[#C9D8FF] w-[200px] hover:hover:bg-[#5F6FFF] rounded-lg ">
                  <img className=" w-[150px] md:w-[200px] h-[200px] md:h-[200px] " src={item.image} alt="" />
                </div>
                <div className="flex gap-2 px-3 mt-2">
                  <input onChange={()=>changeAvailability(item._id)} type="checkbox" checked={item.availability} />
                  
                  <p className={`${item.availability ?  'text-green-600 text-sm' : 'text-red-600 text-sm'}`}>
  {item.availability ? 'Available' : 'Not Available'}
</p>
                 
                </div>
                <div className="px-3 my-2 flex flex-col gap-1">
                  <p className="text-black font-semibold">{item.name}</p>
                  <p className="text-sm font-light">{item.specialty}</p>
                </div>
              </div>
            );
          })}
        </div>
    </div>
  )
}

export default Doctorlist
