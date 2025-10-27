import { useState } from 'react';
import EmployeeCard from './components/EmployeeCard';
import './App.css';

function App() {
  const sampleEmployee = {
    name:{
      first:"Charlie",
      last:"Thompson",
    },
    email: "charlie.thompson@example.com",
    picture:{
      medium: "https://randomuser.me/api/portraits/med/men/40.jpg",
    },
  };

  return (
    <>
      <div>
        <EmployeeCard employee={sampleEmployee} />
      </div>
    </>
  )
}

export default App
