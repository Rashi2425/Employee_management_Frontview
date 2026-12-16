
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const UpdateEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employee, setEmployee] = useState({
    name: '',
    phone: '',
    email: ''
  });

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((response) => {
        setEmployee(response.data);
      })
      .catch((error) => {
        console.log('Fetch Error:', error);
        alert('Employee data not found!');
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    EmployeeService.updateEmployee(employee, id)
      .then(() => {
        alert('Employee Updated Successfully!');
        navigate('/');
      })
      .catch((error) => {
        console.log('Update Error:', error);
        alert('Employee Update Failed!');
      });
  };

  return (
    <div className="max-w-xl mx-auto bg-slate-800 my-20 rounded shadow py-4 px-8">
      <h1 className="text-3xl font-bold text-center text-white py-4">
        Update Employee
      </h1>

      <form onSubmit={updateEmployee}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={employee.name}
          onChange={handleChange}
          className="w-full py-2 px-3 my-4 text-slate-800"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={employee.phone}
          onChange={handleChange}
          className="w-full py-2 px-3 my-4 text-slate-800"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={employee.email}
          onChange={handleChange}
          className="w-full py-2 px-3 my-4 text-slate-800"
          required
        />

        <div className="flex my-4 space-x-4">
          <button
            type="submit"
            className="bg-green-500 text-white py-2 px-6 rounded"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-red-500 text-white py-2 px-6 rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateEmployee;
