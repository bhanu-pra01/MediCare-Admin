import React, { useEffect } from 'react'
import { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import {assets} from "../assets/assets";
import { LogOut, Sliders, SlidersHorizontal, SlidersHorizontalIcon, SlidersVertical } from "lucide-react";
import { DoctorContext } from '../context/DoctorContext';


function Navbar() {

const {aToken,setAToken,slidebar,setSlidebar} = useContext(AdminContext);
const {dToken,getProfileData,profileData,setDToken}= useContext(DoctorContext)

const handleLogout = () => {
  if(aToken){
    aToken && setAToken(null);
    aToken && localStorage.removeItem("adminToken");
  }
  if(dToken){
    dToken && setDToken(null);
    dToken && localStorage.removeItem("dToken");
  }
}

const toggleSlider =()=>{
  setSlidebar((prev)=>!prev)
}

useEffect(()=>{
  if(dToken){
    getProfileData()
  }
},[])

  return (

       <header className="w-full bg-white border-b border-gray-200 px-6 py-4 shadow-sm sticky top-0 z-50">
  <div className="flex items-center justify-between max-w-7xl mx-auto">
    {/* Logo and Brand */}
    <div className="flex items-center space-x-3 gap-x-5">
      <SlidersHorizontal onClick={toggleSlider} className="w-6 h-6 text-gray-600 cursor-pointer" />
      {/* Logo */}
      <img 
        src={assets.medicare} 
        alt="Prescripto Logo" 
        className="w-30 object-contain"
      />
    </div>

    {/* Navigation and User Actions */}
    <div className="flex items-center space-x-4">
      {/* Admin Badge */}
      { aToken   ? 
        <div className="flex items-center bg-gray-100 rounded-full px-3 py-1.5">
        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
        <span className="text-sm font-medium text-gray-700">Admin</span>
        </div> : ''
      }
      
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="flex items-center space-x-2 bg-[#2596be]  text-white px-4 py-2 rounded-full  active:scale-95 shadow-lg hover:shadow-xl cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span className="font-medium">Logout</span>
        
      </button>
    </div>
  
</header>
  )
}

export default Navbar
