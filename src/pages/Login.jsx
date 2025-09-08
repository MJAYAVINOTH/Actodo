import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login(props){

   const navigate = useNavigate()
  const[esuername,setEusername]=useState()
  const[epassword,setEpassword]=useState()
  const [ruser,setRuser] = useState(true)
  

  const users = props.users
  

  function handleuinput(evt){
setEusername(evt.target.value)
}

function handleupassword(evt){
setEpassword(evt.target.value)
}

function checkuser(){
  
  
   var userfound = false  

     users.forEach(function(item){   
console.log(item)

        if(item.username === esuername && item.password === epassword){
        
         console.log("login sucessful")  
           userfound = true    
            navigate("/Landing",{state:{user:esuername}})
        }
     })
   
       if(userfound === false)
        {
         console.log(" login failed")
         setRuser(false)
       

       }

   }  

    return ( 
     <div className="bg-black p-10 ">
     <div className="bg-[#efefef] p-10 border rounded-md">
      <h1 className="text-3xl font-medium"> Hey Hi</h1> 
      {ruser ?  <p> I Help Your Activities After You Login  :)</p> : <p className="text-red-500"> "please signup before login " </p> }
           <div className="flex flex-col gap-2 my-2">
     <input onChange={handleuinput} type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="username" />
     <input onChange={handleupassword} type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="password" />
     <button onClick={checkuser} className="bg-[#8272DA] w-24 p-1 rounded-md ">Login</button>
     <p>Don't  have an account singnup ? <Link to={"Signup"} className="underline" >Login</Link> </p> 
     </div>
     </div>
     </div>

    )
}



export default Login