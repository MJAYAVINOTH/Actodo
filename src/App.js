

import { BrowserRouter, Route, Routes } from "react-router";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import { useState } from "react";

function App() {

  const [users,setusers]=useState([{username:"jhon",password:"12345"},{username:"abc",password:"123"}])

  return (
  
      
     <div>
    <BrowserRouter>
    <Routes>
    <Route path='/' element={<Login users={users} setusers={setusers}/>} ></Route>
    <Route path='/Signup' element={<Signup users={users} setusers={setusers}/>}></Route>
    <Route path="/Landing"  element={<Landing/>}></Route>
  </Routes>
  </BrowserRouter>
   </div>
      
    );
}

export default App;



