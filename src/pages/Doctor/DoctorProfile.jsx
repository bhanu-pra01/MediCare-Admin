import React, { useEffect, useContext, useState } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { Mail, MapPin, Calendar, Edit3, SaveIcon, Trash } from "lucide-react";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

function DoctorProfile() {
  const [edit, setEdit] = useState(false);
  const { dToken, profileData, setprofileData, getProfileData, backendUrl,changeAvailability } =
    useContext(DoctorContext);
  const { formatDate } = useContext(AppContext);

  const updateProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("name", profileData.name);
      formData.append("fees", profileData.fees);
      formData.append("about", profileData.about);
      formData.append(
        "address",
        JSON.stringify({
          line1: profileData.address.line1,
          line2: profileData.address.line2,
        })
      );

      const { data } = await axios.post(
        `${backendUrl}/api/doctor/update-profile`,
        {
          name: formData.get("name"),
          fees: formData.get("fees"),
          about: formData.get("about"),
          address: JSON.parse(formData.get("address")),
        },
        { headers: { dToken } }
      );
      if (data.success) {
        toast.success(data.message);
        await getProfileData();
        setEdit(false);
      }
    } catch (err) {
      toast.error(data.message);
    }
  };

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  return (
    profileData && (
      <div className=" min-h-[90vh] bg-gray-50 md:p-6 w-full overflow-y-scroll">
        <div className="w-[80%] mx-auto bg-white rounded-2xl shadow-lg p-8">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-3xl font-bold text-blue-600">
              {profileData.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>

            <div className="flex-1 text-center md:text-left">
              {edit ? (
                <input
                  className="bg-gray-100 text-3xl font-medium w-full  mb-2"
                  type="text"
                  value={profileData.name}
                  onChange={(e) =>
                    setprofileData((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />
              ) : (
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                  {profileData.name}
                </h1>
              )}
              <p className="text-lg text-gray-600 mb-3">
                {profileData.specialty} — {profileData.degree}
              </p>
              <div className="flex items-center gap-2 px-3 mt-2">
  <label className="flex items-center gap-2 cursor-pointer">
    <input
      type="checkbox"
      checked={profileData.availability}
      onChange={()=>changeAvailability()}
      className="accent-green-600"
    />
    <span
      className={`px-4 py-1 rounded-full text-sm font-medium ${
        profileData.availability
          ? "bg-green-100 text-green-800"
          : "bg-red-100 text-red-800"
      }`}
    >
      {profileData.availability ? "Available" : "Not Available"}
    </span>
  </label>
</div>
              
            </div>
            {!edit ? (
              <button
                onClick={() => setEdit(true)}
                className="flex items-center cursor-pointer gap-2 px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <Edit3 size={18} />
                Edit Profile
              </button>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={updateProfile}
                  className="flex items-center cursor-pointer gap-2 px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <SaveIcon size={18} className="text-green-500" />
                  Save Edit
                </button>
                <button
                  onClick={() => {
                    setEdit(false);
                    getProfileData();
                  }}
                  className="flex items-center cursor-pointer gap-2 px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Trash className="text-red-500" size={18} />
                  Discard
                </button>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 my-6"></div>

          {/* About Section */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              About Me
            </h2>
            {edit ? (
              <textarea
                className="bg-gray-50  mt-1 w-full"
                rows={4}
                type="text"
                value={profileData.about}
                onChange={(e) =>
                  setprofileData((prev) => ({ ...prev, about: e.target.value }))
                }
              />
            ) : (
              <p className="text-gray-600 leading-relaxed">
                {profileData.about}
              </p>
            )}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Experience
              </h3>
              <p className="text-gray-800 font-medium">
                {profileData.experience}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Consultation Fee
              </h3>
              {edit ? (
                <input
                  className="bg-gray-50  font-medium  mt-1"
                  type="Number"
                  value={profileData.fees}
                  onChange={(e) =>
                    setprofileData((prev) => ({
                      ...prev,
                      fees: e.target.value,
                    }))
                  }
                />
              ) : (
                <p className="text-gray-800 font-medium">
                  ₹ {profileData.fees}
                </p>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">Email</h3>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-gray-500" />
                <p className="text-gray-800">{profileData.email}</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                Member Since
              </h3>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-500" />
                <p className="text-gray-800">{formatDate(profileData.date)}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 my-6"></div>

          {/* Address Section */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-2">Address</h3>
            {edit ? (
              <p>
                <input
                  className="bg-gray-100 max-w-52 "
                  type="text"
                  value={profileData.address.line1}
                  onChange={(e) =>
                    setprofileData((prev) => ({
                      ...prev,
                      address: {
                        ...prev.address,
                        line1: e.target.value,
                      },
                    }))
                  }
                />
                <br />
                <input
                  className="bg-gray-100 max-w-52 mt-2"
                  type="text"
                  value={profileData.address.line2}
                  onChange={(e) =>
                    setprofileData((prev) => ({
                      ...prev,
                      address: {
                        ...prev.address,
                        line2: e.target.value,
                      },
                    }))
                  }
                />
              </p>
            ) : (
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-gray-500 mt-0.5" />
                <p className="text-gray-800">
                  {profileData.address.line1}, {profileData.address.line2}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  );
}

export default DoctorProfile;
