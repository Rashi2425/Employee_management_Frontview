/*import React from 'react';

const Navbar = () => {
  return (
    <div className="bg-slate-800 h-16 px-16 items-center flex">
     <h1 className="text-3xl font-bold text-grey-500">
      🧑‍💻 Employee Service</h1>

     <div className="space-x-4 ml-auto">
    <a className="hover:text-blue-400" href="/">Home</a>
    <a className="hover:text-blue-400" href="/">profile</a>
    <a className="hover:text-blue-400" href="/">logout</a>   
   </div>
    </div>   
    
      )
}

export default Navbar;



import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full bg-slate-800 px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">

      <h1 className="text-xl sm:text-3xl font-bold text-white text-center">
        🧑‍💻 Employee Service
      </h1>

      <div className="flex flex-wrap justify-center gap-5 text-white">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/" className="hover:text-blue-400">Profile</Link>
        <Link to="/" className="hover:text-blue-400">Logout</Link>
      </div>

    </nav>
  );
};

export default Navbar;
*/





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


