//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
import './App.css'
import{BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from'./components/Navbar';
//import EmployeeList from'./components/EmployeeList';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import UpdateEmployee from './components/UpdateEmployee';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
    <Routes>
      <Route index element={<EmployeeList/>}/>
      <Route path="/" element={<EmployeeList/>}/>
      <Route path="/addEmployee" element={<AddEmployee/>}/>
      <Route path="/editEmployee/:id" element={<UpdateEmployee />} />
    
    </Routes>
  </BrowserRouter>
    </div>
  );
}

export default App;
