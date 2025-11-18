import React, { useState, useEffect } from "react";
import { LiaRunningSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";

// Dummy data representing the existing record we want to edit
const initialRunningRecord = {
  date: "2025-11-17",
  distance: "5.5",
  location: "สวนลุมพินี", // Lumpini Park
  // Assuming a pre-existing image URL for display
  initialImageUrl: "https://via.placeholder.com/300?text=Existing+Run+Image",
  imageFile: null,
};

export default function UpdateMyrun() {
  // 1. Initialize state with a placeholder or actual data to be updated
  const [formData, setFormData] = useState(initialRunningRecord);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(
    initialRunningRecord.initialImageUrl // Set initial preview URL from existing data
  );

  // Load existing image URL into the preview state on initial render
  useEffect(() => {
    if (initialRunningRecord.initialImageUrl) {
      setImagePreviewUrl(initialRunningRecord.initialImageUrl);
    }
  }, []);

  // 2. Handler for text/number inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 3. Handler for file input (including image preview logic)
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      // 3.1. Create URL for image preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);

      // 3.2. Update state with the new file
      setFormData((prev) => ({
        ...prev,
        imageFile: file,
      }));
    } else {
      // Revert to initial image if file selection is cancelled
      setImagePreviewUrl(initialRunningRecord.initialImageUrl);
      setFormData((prev) => ({
        ...prev,
        imageFile: null,
      }));
    }
  };

  // 4. Handler for form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updating Running Data:", formData);
    alert('Data updated! Check the console.');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-10/12 mx-auto border-gray-300 p-6 shadow-md mt-20 rounded-lg border"
    >
      <div className="w-full">
        <LiaRunningSolid className="text-gray-800 text-[120px] font-bold mx-auto block mb-4" />
        <h1 className="text-center text-gray-800 text-2xl font-bold mb-6">
          แก้ไขข้อมูลการวิ่ง
        </h1>

        <div className="w-8/12 mx-auto">
          
          {/* Input 1: Date */}
          <div className="mt-5">
            <label className="text-gray-600">ป้อนวันที่วิ่ง</label>
            <input
              placeholder="ป้อนวันที่วิ่ง"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="border border-gray-300 w-full p-2 mt-1 rounded"
            />
          </div>
          
          {/* Input 2: Distance */}
          <div className="mt-5">
            <label className="text-gray-600">ระยะทางที่วิ่ง</label>
            <input
              placeholder="ระยะทางที่วิ่ง"
              type="number"
              name="distance"
              value={formData.distance}
              onChange={handleChange}
              className="border border-gray-300 w-full p-2 mt-1 rounded"
            />
          </div>
          
          {/* Input 3: Location */}
          <div className="mt-5">
            <label className="text-gray-600">สถานที่วิ่ง</label>
            <input
              placeholder="สถานที่วิ่ง"
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="border border-gray-300 w-full p-2 mt-1 rounded"
            />
          </div>
          
          {/* Image Preview and Upload */}
          <div className="my-5">
            <label className="text-gray-600 block mb-3">รูปภาพหลักฐาน (Evidence Image)</label>
            
            {/* 5. Image Preview Section */}
            {imagePreviewUrl && (
              <div className="mb-4 border border-gray-300 rounded overflow-hidden">
                <img 
                  src={imagePreviewUrl} 
                  alt="Current Record Image Preview" 
                  className="w-full h-auto object-cover" 
                />
              </div>
            )}
            
            <input
              type="file"
              className="hidden"
              id="selectImage"
              accept="image/*"
              name="imageFile"
              onChange={handleFileChange}
            />
            <label
              htmlFor="selectImage"
              className="py-2 px-4 bg-blue-500 hover:bg-blue-700 cursor-pointer text-white rounded flex items-center justify-center w-full"
            >
              <FaCloudUploadAlt className="mr-2 text-xl" />
              {/* Display either the new file name or the default text */}
              {formData.imageFile ? formData.imageFile.name : "SELECT NEW FILE TO UPLOAD"}
            </label>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 p-3 rounded-md text-white 
            mt-5 hover:bg-green-700 cursor-pointer block"
          >
            อัปเดตข้อมูลการวิ่ง (Update Run)
          </button>
        </div>
      </div>
      <div className="mt-8 text-center">
        <Link to="/ShowallMyrun" className="text-red-600 hover:underline">
          กลับไปหน้าการวิ่งของฉัน
        </Link>
      </div>
    </form>
  );
}