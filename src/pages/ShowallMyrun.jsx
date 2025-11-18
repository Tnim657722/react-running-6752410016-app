import React, { useEffect, useState } from "react";
import { LiaRunningSolid } from "react-icons/lia";
import { Link } from "react-router-dom";
import { supabase } from "../lip/supabaseClient";

export default function ShowallMyrun() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRuns = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("myrun_tb")
        .select("*")
        .order("run_data", { ascending: false });
      if (!error) setRuns(data || []);
      setLoading(false);
    };
    fetchRuns();
  }, []);

  return (
    <div className="pt-8 pb-8"> 
      <div className="w-8/12 mx-auto border border-gray-300 p-4 shadow-md rounded-lg">
        <LiaRunningSolid
          className="text-gray-800 text-[120px] font-bold mx-auto block mb-4"
        />
        <h1 className="text-center text-gray-800 text-2xl font-bold">
          Welcome to MyRun
        </h1>
        <h1 className="text-center text-gray-800 text-sm mt-4">
          Your personal running record
        </h1>
        <h1 className="text-center text-gray-800 text-sm mt-4 mb-8">
          You can create and Update your running records
        </h1>

        <table className="w-full border border-gray-800 text-sm">
          <thead>
            <tr className="bg-gray-300">
              <th className="border border-gray-300 p-2">No.</th> 
              <th className="border border-gray-300 p-2">วันที่วิ่ง</th>
              <th className="border border-gray-300 p-2">รูปที่วิ่ง</th>
              <th className="border border-gray-300 p-2">ระยะทางในการวิ่ง</th>
              <th className="border border-gray-300 p-2">สถานที่วิ่ง</th>
              <th className="border border-gray-300 p-2">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center p-4">Loading...</td>
              </tr>
            ) : runs.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center p-4">ไม่มีข้อมูล</td>
              </tr>
            ) : (
              runs.map((run, idx) => (
                <tr key={run.id || idx}>
                  <td className="border border-gray-300 p-2">{idx + 1}</td>
                  <td className="border border-gray-300 p-2">{run.run_data || run.run_date}</td>
                  <td className="border border-gray-300 p-2">
                    {run.run_image_url ? (
                      <img src={run.run_image_url} alt="run" className="h-16 mx-auto" />
                    ) : "-"}
                  </td>
                  <td className="border border-gray-300 p-2">{run.run_distance}</td>
                  <td className="border border-gray-300 p-2">{run.run_place}</td>
                  <td className="border border-gray-300 p-2">
                    <Link
                      to={`/UpdateMyrun/`}
                      className="text-blue-600 hover:underline mr-5"
                    >
                      แก้ไข
                    </Link>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={async () => {
                        if (window.confirm("ยืนยันการลบข้อมูลนี้?")) {
                          await supabase.from("myrun_tb").delete().eq("id", run.id);
                          setRuns(runs.filter(r => r.id !== run.id));
                        }
                      }}
                    >
                      ลบ
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <Link 
          to="/CreateMyrun"
          className="w-2/3 mt-5 mx-auto block" 
        >
          <button
            className="w-full bg-blue-700 p-3 rounded-md text-white 
            hover:bg-blue-500 cursor-pointer"
          >
            เพิ่มข้อมูลการวิ่งของฉัน
          </button>
        </Link>
      </div>
    </div>
  );
}