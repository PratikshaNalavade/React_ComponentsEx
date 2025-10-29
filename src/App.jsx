import { useState } from 'react'

import './App.css'
import Student from './Student'
import Employee from './Employee'
import Employee1 from './Employee1';

function App() {
  const studentName='Pratiksha';
  const age=22;

  // creating object
  const employee={
    ename:'Avishkar',
    salary:30000,
    emp_age:30
  }

  const subMarks=[60,70,80];
  return (
    <>
      {/* <Student stdName={studentName} age={age}></Student> */}

      <Employee1 emp={employee} subMarks={subMarks}></Employee1> 
      <hr/>
    </>
  )
}

export default App
