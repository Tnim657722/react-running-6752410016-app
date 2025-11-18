import React from "react";
import { LiaRunningSolid } from "react-icons/lia";
import { Link } from 'react-router-dom';

export default function Home() {
  return (
   <div div className="w-10/12 mx-auto border-gray-300 p-6 shadow-md mt-20 rounded-lg">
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
        <h1 className="text-center text-gray-800 text-sm mt-4">
          You can create and Update your running records
        </h1>
        <Link to="/ShowallMyrun">
        <button
        
          className="w-2/10 bg-blue-700 p-3 rounded-md text-white 
          mt-5 hover:bg-blue-500 cursor-pointer mx-auto block"
        >
          เข้าสู่หน้าการวิ่งของฉัน
        </button>
        </Link>
      </div>
    </div>
  );
}
