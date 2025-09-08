import { useState } from "react"
import TodoItem from "./TodoItem"

function TodoList(props){

  const activityArr = props.activityArr
  const setActivityArr = props.setActivityArr





    return(

         <div className="bg-[#BDB4EA] border rounded-md  flex-grow  my-2  p-2">
        <h1 className="text-2xl font-medium">Today activity </h1>
      
        {activityArr.length===0 ?   <p>you haven't anything yet </p> : ""}
        { activityArr.map(function(item,index){
          return  <TodoItem id={item.id} activityArr={activityArr} setActivityArr={setActivityArr} item={item} index={index}/>
        })

        }
       
      </div>
    )
}



export default TodoList