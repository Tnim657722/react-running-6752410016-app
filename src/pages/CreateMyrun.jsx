import React, { useState } from "react";
import { LiaRunningSolid } from "react-icons/lia";
import { FaCloudUploadAlt } from "react-icons/fa";
import { supabase } from '../lip/supabaseClient.js';
import { Link } from "react-router-dom";

export default function CreateMyrun() {
  const [formData, setFormData] = useState({
    date: "",
    distance: "",
    location: "",
    imageFile: null,
  });

  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreviewUrl(reader.result);
      reader.readAsDataURL(file);

      setFormData((prev) => ({
        ...prev,
        imageFile: file,
      }));
    } else {
      setFormData((prev) => ({ ...prev, imageFile: null }));
      setImagePreviewUrl(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { date, distance, location, imageFile } = formData;
    let imageUrl = "";

    try {
      // ⭐ UPLOAD IMAGE → bucket: Myrun_bk
      if (imageFile) {
        const ext = imageFile.name.split('.').pop();
        const fileName = `${Date.now()}.${ext}`;
        const filePath = `runs/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("myrun_bk")
          .upload(filePath, imageFile);

        if (uploadError) throw uploadError;

        // ⭐ Get Public URL
        const { data: urlData } = supabase.storage
          .from("myrun_bk")
          .getPublicUrl(filePath);

        imageUrl = urlData.publicUrl;
      }

      // ⭐ INSERT → table: myrun_tb
      const { error: insertError } = await supabase
        .from("myrun_tb")
        .insert([
          {
            run_data: date,                // ถ้า date เป็นชนิด date
            run_date: date,                // ถ้าอยากเก็บเป็น text ด้วย
            run_distance: parseFloat(distance),
            run_place: location,
            run_image_url: imageUrl,
          }
        ]);

      if (insertError) throw insertError;

      alert("บันทึกข้อมูลสำเร็จ!");

      // Reset
      setFormData({ date: "", distance: "", location: "", imageFile: null });
      setImagePreviewUrl(null);

    } catch (err) {
      alert(`เกิดข้อผิดพลาด: ${err.message}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-10/12 mx-auto border-gray-300 p-6 shadow-md mt-20 rounded-lg border"
    >
      <div className="w-full">
        <LiaRunningSolid className="text-gray-800 text-[120px] mx-auto block mb-4" />
        <h1 className="text-center text-gray-800 text-2xl font-bold mb-6">
          เพิ่มข้อมูลการวิ่งของฉัน (Add My Running Data)
        </h1>

        <div className="w-8/12 mx-auto">

          {/* Date */}
          <div className="mt-5">
            <label className="text-gray-600">ป้อนวันที่วิ่ง</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="border border-gray-300 w-full p-2 mt-1 rounded"
              required
            />
          </div>

          {/* Distance */}
          <div className="mt-5">
            <label className="text-gray-600">ระยะทางที่วิ่ง (กม.)</label>
            <input
              type="number"
              name="distance"
              value={formData.distance}
              onChange={handleChange}
              className="border border-gray-300 w-full p-2 mt-1 rounded"
              step="0.01"
              required
            />
          </div>

          {/* Location */}
          <div className="mt-5">
            <label className="text-gray-600">สถานที่วิ่ง</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="border border-gray-300 w-full p-2 mt-1 rounded"
              required
            />
          </div>

          {/* Image Upload */}
          <div className="my-5">
            <label className="text-gray-600 block mb-3">
              รูปภาพหลักฐาน (Evidence Image)
            </label>

            {imagePreviewUrl && (
              <div className="mb-4 border rounded overflow-hidden max-h-64">
                <img src={imagePreviewUrl} className="w-full h-auto object-cover" />
              </div>
            )}

            <input
              type="file"
              id="selectImage"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />

            <label
              htmlFor="selectImage"
              className="py-2 px-4 bg-blue-500 hover:bg-blue-700 cursor-pointer
              text-white rounded flex items-center justify-center w-full"
            >
              <FaCloudUploadAlt className="mr-2 text-xl" />
              {formData.imageFile ? formData.imageFile.name : "เลือกไฟล์รูปภาพ"}
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 p-3 rounded-md text-white mt-5
            hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? "กำลังบันทึก..." : "บันทึกการวิ่ง"}
          </button>

          {/* กลับไปหน้าหลัก */}
          <Link
            to="/ShowallMyrun"
            className="block text-center text-red-600 mt-6 hover:underline"
          >
            กลับไปหน้าการวิ่งของฉัน
          </Link>
        </div>
      </div>
    </form>
  );
}
