import 'bootstrap/dist/css/bootstrap.min.css'
import Signup from './Signup';
import Login from './Login'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Dashboard from './Dashboard';
import { useState } from 'react';
function App() {
    const [user,setUser]= useState(null);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Signup/>}></Route>
          <Route path='/login' element={<Login setUser={setUser}/>}></Route>
          <Route path='/dashboard' element={<Dashboard user={user} />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
