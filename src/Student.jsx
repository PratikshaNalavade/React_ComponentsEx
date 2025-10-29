import React from 'react'

function Student(props) {  //using props
  return (
    <>
    <div>
    <h1>This is function based component</h1>

    <h2>data access from App</h2>
    <h3>Student Name:{props.stdName}</h3> 
    <h3>Student Age:{props.age}</h3>

    </div>
    </>
  )
}

export default Student