import React, { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"


function Signup({users,setusers}){
 
  const navigate = useNavigate()
  const[esuername,setEusername]=useState("")
  const[epassword,setEpassword]=useState("")
  
  // const users=props.users
  // const setusers = props.setusers  

function handleuinput(evt){
setEusername(evt.target.value)
}

function handleupassword(evt){
setEpassword(evt.target.value)
}

function addUser(){
  setusers([...users,{username:esuername,password:epassword}])
  navigate("/")
  console.log(users)
}

return (
     <div className="bg-black p-10 ">
     <div className="bg-[#efefef] p-10 border rounded-md">
      <h1 className="text-3xl font-medium"> Het Hi</h1>
       <p>Signup Here  :)</p>
     
     <div className="flex flex-col gap-2 my-2">
        <input  onChange={handleuinput}
         type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="username" />
     
        <input onChange={handleupassword}
         type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="password" />
    
        <input 
         type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="confirm passeord" />
 
          <button onClick={addUser} className="bg-[orange] w-24 p-1 rounded-md ">Sign Up</button>

        <p>Allready have an account ? <Link to={"/"} className="underline" >Login</Link> </p> 
      

     </div>
   
          
     </div>
     </div>
    
)
}

export default Signup 