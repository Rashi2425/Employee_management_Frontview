/*import React, { useEffect, useState } from 'react';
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





import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const UpdateEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    id: '',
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
        console.error(error);
        alert('Unable to Fetch Employee!');
      });
  }, [id]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    EmployeeService.updateEmployee(employee, id)
      .then(() => {
        alert('Employee Updated Successfully!');
        navigate('/');
      })
      .catch((error) => {
        console.error(error);
        alert('Employee Update Failed!');
      });
  };

  return (
    <div className="w-full max-w-xl mx-auto my-6 sm:my-12 px-4 sm:px-8 py-6 bg-white rounded-lg shadow-xl text-black">

      <h1 className="text-2xl sm:text-4xl font-bold text-center mb-6">
        Update Employee
      </h1>

      <form onSubmit={updateEmployee}>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Employee Name"
            value={employee.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md p-3"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={employee.phone}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md p-3"
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email Address"
            value={employee.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-400 rounded-md p-3"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700"
          >
            Cancel
          </button>
        </div>

      </form>
    </div>
  );
};

export default UpdateEmployee;
*/




import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeService from '../Service/EmployeeService';

const UpdateEmployee = () => {

  const [employee, setEmployee] = useState({
    id: '',
    name: '',
    phone: '',
    email: ''
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    EmployeeService.getEmployeeById(id)
      .then((response) => {
        setEmployee(response.data);
      })
      .catch((error) => {
        console.log(error);
        alert("Employee data not found!");
      });
  }, [id]);

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const updateEmployee = (e) => {
    e.preventDefault();

    EmployeeService.updateEmployee(employee, id)
      .then(() => {
        alert("Employee Updated Successfully!");
        navigate('/');
      })
      .catch((error) => {
        console.log(error);
        alert("Update Failed!");
      });
  };

  return (
    <div className="form-container">

      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
        Update Employee
      </h2>

      <form onSubmit={updateEmployee}>

        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter Employee Name"
          value={employee.name}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={employee.phone}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email Address"
          value={employee.email}
          onChange={handleChange}
          required
        />

        <div className="flex flex-wrap justify-center gap-3 mt-4">

          <button
            type="submit"
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="bg-red-600 text-white px-5 py-2 rounded"
          >
            Cancel
          </button>

        </div>

      </form>
    </div>
  );
};

export default UpdateEmployee;

