
import { useState } from "react"

function AddTodoForm(props){
  
  const activityArr = props.activityArr
  const setActivityArr = props.setActivityArr
 const[newActivity,setNewActivity] = useState()

 function handleChange(evt){
  setNewActivity(evt.target.value)
 }

 function addactivity(){
setActivityArr([...activityArr,{id:activityArr.length+1,activity:newActivity}])
setNewActivity("")
 }

    return(
 <div  className="flex flex-col gap-3">  
        <h1 className="text-2xl">Manage Activity</h1>
       
       <div>
        <input value={newActivity} onChange={handleChange} className="p-1   border border-black rounded bg-transparent" type="text"  placeholder="next Activity "/>
        <button onClick={addactivity} className="bg-black text-white p-1 gap-2 border border-black" >Add</button>
      </div>
       </div>

    )
}

export default AddTodoForm