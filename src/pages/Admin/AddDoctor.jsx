import React, { useState,useContext } from 'react';
import { Camera } from 'lucide-react';
import {AdminContext} from '../../context/AdminContext.jsx';
import {toast} from 'react-toastify'
import axios from 'axios';
export default function AddDoctor() {

  const [docImg, setDocImg] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [specialty, setSpecialty] = useState('General physician');
  const [degree, setDegree] = useState('');
  const [experience, setExperience] = useState('1 year');
  const [fees, setFees] = useState('');
  const [address1, setAddress1] = useState('');
  const [address2, setAddress2] = useState('');
  const [about, setAbout] = useState('');
  

 const {aToken,backendUrl}=useContext(AdminContext)


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if(!docImg){
        console.log("Image not selected")
        return toast.error("Image not selected")
      }
      
        const formData=new FormData()
        
        formData.append('image',docImg)
        formData.append('name',name)
        formData.append('email',email)
        formData.append('password',password)
        formData.append('specialty',specialty)
        formData.append('degree',degree)
        formData.append('experience',experience)
        formData.append('fees',Number(fees))
        formData.append('address',JSON.stringify({line1:address1,line2:address2}))
        formData.append('about',about)

        formData.forEach((value, key) => {
          console.log(`${key}: ${value}`);
        });
      
        
        const {data}=await axios.post(`${backendUrl}/api/admin/add-doctor`,formData,{headers:{aToken}})

        console.log("Response data:", data);

        if(data.success){
          toast.success(data.message)
          setDocImg(false);
          setName('');  
          setEmail('');
          setPassword('');
          setSpecialty('General physician');
          setDegree(''); 
          setExperience('1 year');
          setFees('');
          setAddress1('');
          setAddress2('');
          setAbout('');

        }else{
          toast.error(data.message)
        }
      
    } catch (error) {
      toast.error("Something went wrong, please try again later");
      console.error("Error adding doctor:", error);
    }

    
  };

  return (
    <div className=" ml-6 mr-4 bg-[#F8F9FD] w-full mt-2.5 rounded-lg  shadow-sm overflow-y-auto ">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h2 className="text-lg font-medium text-gray-900">Add Doctor</h2>
      </div>

      {/* Form */}
      <div className=" w-[80%] mx-auto  space-y-6 p-4 max-h-[80vh] overflow-y-auto" onSubmit={handleSubmit}>
        {/* Profile Picture Upload */}
        <div className="flex items-center space-x-4">
          {docImg ? <img src={URL.createObjectURL(docImg)} alt="" className=' rounded-full w-16 h-16 border-2 border-dashed border-gray-300' /> : (
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300">
           
            <Camera  className="w-6 h-6 text-gray-400" />
  
          </div>)}
          <div>
            <label htmlFor="doc-img" className="text-sm text-gray-600">Upload doctor picture</label>
            <input type="file"  onChange={(e)=> setDocImg(e.target.files[0])} id="doc-img" hidden className='text-sm text-gray-600' />
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Doctor Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Doctor name
            </label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
              placeholder="Name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Specialty */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Speciality
            </label>
            <select
              name="specialty"
              value={specialty}
              onChange={(e)=>setSpecialty(e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="General physician">General physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Gastroenterologist">Gastroenterologist</option>
              <option value="Pediatrician">Pediatrician</option>
            </select>
          </div>

          {/* Doctor Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Doctor Email
            </label>
            <input
            required
              type="email"
              name="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Education */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Education
            </label>
            <input
              type="text"
              name="education"
              value={degree}
              required
              onChange={(e)=>setDegree(e.target.value)}
              placeholder="Education"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Doctor Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Doctor Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              required
              onChange={(e)=>setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Address 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <input
              type="text"
              name="address1"
              value={address1}
              required
              onChange={(e)=>setAddress1(e.target.value)}
              placeholder="Address 1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Experience */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience
            </label>
            <select
              name="experience"
              value={experience}
              required
              onChange={(e)=>setExperience(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            >
              <option value="Experience">Experience</option>
              <option value="1 year">1 year</option>
              <option value="2 years">2 years</option>
              <option value="3 years">3 years</option>
              <option value="4 years">4 years</option>
              <option value="5+ years">5+ years</option>
              <option value="10+ years">10+ years</option>
            </select>
          </div>

          {/* Address 2 */}
          <div>
            <input
              type="text"
              name="address2"
              value={address2}
              onChange={(e)=>setAddress2(e.target.value)}
              placeholder="Address 2"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mt-7"
            />
          </div>

          {/* Fees */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fees
            </label>
            <input
              type="text"
              name="fees"
              value={fees}
              required
              onChange={(e)=>setFees(e.target.value)}
              placeholder="Your fees"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* About Me */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            About me
          </label>
          <textarea
            name="aboutMe"
            value={about}
            required
            onChange={(e)=>setAbout(e.target.value)}
            placeholder="Write about Doctor"
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Submit Button */}
        <div>
          <button onClick={handleSubmit}
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add doctor
          </button>
        </div>
      </div>
    </div>
  );
}