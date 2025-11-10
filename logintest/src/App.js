import React from 'react'
import Register from './Register'
import Home from './Home'
import { BrowserRouter,Route,Routes} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/onlineappointment" element={<Register/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App