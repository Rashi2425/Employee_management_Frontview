import React from 'react'
import {useNavigate} from 'react-router-dom'

const EmployeeList = () => {
  const navigate = useNavigate();
  return (
    <div  className="container mx-auto my-8">
<div>
    <button 
    onClick={()=> navigate('/addEmployee')}
    className="bg-slate-600 hover:bg-blue-700 my-12 font-semibold px-20 py-2 rounded">Add Employee</button>
  
</div>
    <div>
      <table className="shadow">
        <thead className="bg-slate-600">
          <th className="px-6 py-3 uppercase tracking-wide">Name</th>
          <th className="px-6 py-3 uppercase tracking-wide">phone</th>
          <th className="px-6 py-3 uppercase tracking-wide">Email</th>
          <th className="px-6 py-3 uppercase tracking-wide">Action</th>
        </thead>
        <tbody>
          <tr className="hover:bg-white hover:text-black">
          <td className="text-left px-6 py-4 whitespace-nowrap">Rashi yadav</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7049895881</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">rashi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>
            </td>
        </tr>
         <tr className="hover:bg-white hover:text-black">
           <td className="text-left px-6 py-4 whitespace-nowrap"> prachi patel</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7049854551</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">prachi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>
          </td>
          </tr>
          <tr className="hover:bg-white hover:text-black">
          <td className="text-left px-6 py-4 whitespace-nowrap">shakshi kushwaha</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7044771881</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">sakshi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>
          </td>
           </tr>
           <tr className="hover:bg-white hover:text-black ">
           <td className="text-left px-6 py-4 whitespace-nowrap">piyu pawar</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">7049488867</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">pihuyi@example.com</td>
          <td className="text-left px-6 py-4 whitespace-nowrap">
            <a>Edit 📑</a>
            <a>Delete 🗑️</a>

          </td>
          </tr>
        
      </tbody>
        </table> 
          </div>
    </div>      
    );
};

export default EmployeeList;