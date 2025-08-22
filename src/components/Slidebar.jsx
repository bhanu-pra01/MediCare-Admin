import React, { useState,useContext, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Calendar, UserPlus, Users, User2Icon} from "lucide-react";
import { LucideUserPen } from 'lucide-react';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';

function Slidebar() {
   const {dToken} = useContext(DoctorContext)
    const {aToken,slidebar,setSlidebar} = useContext(AdminContext) // Simulated auth token
    useEffect(()=>{
      console.log("Slidebar state:", slidebar);
    },[slidebar])

    return (
        <div className={`w-64 h-screen bg-white border-r border-gray-200 shadow-sm max-h-[90vh] ${slidebar ? 'block' : 'hidden'}`}>
            {aToken && (
                <nav className="flex flex-col h-full">
                    {/* Header/Logo Area */}
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-800">Admin Panel</h2>
                    </div>

                    {/* Navigation Links */}
                    <ul className="flex-1 px-4 py-6 space-y-2">
                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/admin-dashboard"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <Home className="w-5 h-5 mr-3 transition-colors" />
                                <span>Dashboard</span>
                            </NavLink>
                        </li>

                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/all-appointments"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <Calendar className="w-5 h-5 mr-3 transition-colors" />
                                <span>Appointments</span>
                            </NavLink>
                        </li>

                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/add-doctor"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <UserPlus className="w-5 h-5 mr-3 transition-colors" />
                                <span>Add Doctor</span>
                            </NavLink>
                        </li>

                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/doctors-list"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <Users className="w-5 h-5 mr-3 transition-colors" />
                                <span>Doctor List</span>
                            </NavLink>
                        </li>
                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/patient-list"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <Users className="w-5 h-5 mr-3 transition-colors" />
                                <span>Patient List</span>
                            </NavLink>
                        </li>
                    </ul>

                    
                </nav>
            )}

            
             {/* doctor Navigation */}

            {dToken && (
                <nav className="flex flex-col h-full">
                    {/* Header/Logo Area */}
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-800">Doctor Panel</h2>
                    </div>

                    {/* Navigation Links */}
                    <ul className="flex-1 px-4 py-6 space-y-2">
                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/doctor-dashboard"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <Home className="w-5 h-5 mr-3 transition-colors" />
                                <span>Dashboard</span>
                            </NavLink>
                        </li>

                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/doctor-appointment"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <Calendar className="w-5 h-5 mr-3 transition-colors" />
                                <span>Appointments</span>
                            </NavLink>
                        </li>

                        <li onClick={()=>setSlidebar((false))}>
                            <NavLink 
                                to="/doctor-profile"
                                className={({ isActive }) => 
                                    `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                                        isActive 
                                            ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600 shadow-sm' 
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`
                                }
                            >
                                <LucideUserPen className="w-5 h-5 mr-3 transition-colors" />
                                <span>Doctor Profile</span>
                            </NavLink>
                        </li>
                        
                    </ul>

                    
                </nav>
            )}
        </div>
    )
}

export default Slidebar