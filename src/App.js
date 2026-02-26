import React from 'react';
import Sidebar from './components/Sidebar'; 
import Navbar from './components/Navbar';
import './App.css';
import Employees from './components/Employee';
import EmployeeCard from './components/EmployeeCard';
import EmployeeGrid from './components/EmployeeGrid';
import Pagination from './components/Pagination';

function App() {
  return (
    <div className="app-container">
      {/* Left side: Sidebar */}
      <Sidebar />

      {/* Right side: Everything else */}
      <div className="main-content">
        <Navbar />
      
        <div className="content-area">

          <Employees/>
          {/* <EmployeeCard/> */}
          <EmployeeGrid/>
        </div>

        <Pagination />
      </div>
    </div>
  );
}

export default App;