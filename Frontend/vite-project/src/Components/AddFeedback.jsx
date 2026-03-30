import React, { useState } from 'react'

function AddFeedback  () {
    const [form,setForm]=useState(
        coursename="",
        courseduration="",  
    rating=""
    )
const handleChange=async()=>{
    setForm[{...form,[e.target.value]:e.target.name}]
    await axios.post('http://localhost3000://id',form)
  return (
    <div>
        
    </div>
  )
}
}

export default AddFeedback;