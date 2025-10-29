import React from 'react'

// function Employee1({emp}) {    //using object creation access all records
function Employee1({emp:{ename, salary},subMarks}){  //if we want to access sepcific record 
  return (
    <div>

    <h1>Access data from app</h1>
    <h2>Employee Name:{ename}</h2>
    <h2>Employee Salary:{salary}</h2>
    
    {/* <h3>Employee Age:{emp.emp_age}</h3> */}
    <hr/>
    <ul>
        {
            subMarks.map((m) => (
                <li>{m}</li>
            ))
        }
    </ul>
    </div>
  )
}

export default Employee1