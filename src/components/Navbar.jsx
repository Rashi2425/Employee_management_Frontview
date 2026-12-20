import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-slate-800 min-h-16 px-4 sm:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">

      <h1 className="text-xl sm:text-3xl font-bold text-white">
        🧑‍💻 Employee Service
      </h1>

      <div className="flex flex-wrap justify-center gap-5 text-white">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/addEmployee" className="hover:text-blue-400">Add Employee</Link>
      </div>

    </nav>
  );
};

export default Navbar;


