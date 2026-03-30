
import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const Dashboard = () => {
    const navigate = useNavigate()
    useEffect(()=>{
        fetchData();
    })
    const fetchData=async()=>{
        await axios.get('http://localhost300://feedback')
        fetchData()
    }
    const handleDelete=async()=>{
        await axios.delete('http://localhost3000://feedback/:id')
        fetchData()
    }
  return (
    <div>
        <table border={1}>
            <thead>
                 <tr>
                     <th> Course Name</th>
                     <th>Course Duration</th>
                     <th>Rating</th>
                 </tr>
             </thead>
             <tbody>
                <tr>FULL STACK</tr>
             </tbody>
         </table>

    </div>
  )
}

export default Dashboard