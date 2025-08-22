import React from 'react'
import { useContext ,useEffect,useState } from 'react' 
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios';
import Loading from '../../components/Loading'; // Import  Loading component
function PatientList() {

const {backendUrl,aToken}=useContext(AdminContext)
  
const [alluser, setAllUser] = React.useState([]);

  const [isLoading, setIsLoading] = useState(true) // Add loading state

const fetchallUser= async()=>{
  try{
    const {data}= await axios.get(`${backendUrl}/api/admin/get-all-patient`,
        { headers: {aToken} })
        if(data.success){
          setAllUser(data.users);
        }
  }
  catch(err){
    toast.error("Error fetching patients");
    console.error("Error fetching patients:", err);
  }
  finally{
    setIsLoading(false) // Set loading to false when done (success or error)
  }
}

useEffect(()=>{
  fetchallUser();
},[])

// Show loading component while data is being fetched
if(isLoading) {
  return (
    <div className="w-[60%] mx-auto  p-6 flex items-center justify-center min-h-[90vh]">
      <Loading />
    </div>
  )
}

  return (
 <div className="bg-gray-50 p-6 rounded-lg shadow-sm w-full ml-7 mr-7 mx-auto h-[90vh] flex flex-col">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">All Patients</h2>
      
      <div className="flex-1 overflow-hidden">
        <div className="h-full overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-gray-50">
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">#</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Email</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Gender</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">dob</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Phone</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Address</th>
                <th className="w-10"></th>
              </tr>
            </thead>
           
            <tbody>
              {alluser.map((user) => (
                <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50 h-2.5">
                  <td className="py-4 px-4 text-sm text-gray-900">{user._id}</td>
                  
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={user.image} 
                        alt=''
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  
                  <td className="py-4 px-4 text-sm text-gray-600">{user.email}</td>
                  <td className="py-4 px-4 text-sm text-gray-900">{user.gender}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{user.dob}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">{user.phone}</td>
                  <td className="py-4 px-4 text-sm text-gray-600">
                    <p>{user.address.line1}</p>
                    <p>{user.address.line2}</p>
                  </td>
                  {/* <td className="py-4 px-4 text-sm text-gray-600">{user.address}</td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default PatientList
