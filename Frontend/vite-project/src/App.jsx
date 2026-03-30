import React from 'react'
import Navbar from './Components/Navbar'
import AddFeedback from './Components/AddFeedback'
import Dashboard from './Components/Dashboard'
import EditFeedback from './Components/EditFeedback'
import {Routes,Route} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/>
     <Routes>
      <Route path='/'element={<Dashboard/>}></Route>
      <Route path='/add feedback'element={<AddFeedback/>}> </Route>
      <Route path='/edit feedback' element={<EditFeedback/>}></Route>
     </Routes>
    </div>
  )
}

export default App