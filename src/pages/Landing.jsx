import Header from "../components/Header";
import Card from "../components/Card";
import TodoContainer from "../components/TodoContainer"; 
import { useLocation } from "react-router";

function Landing (){

    const data = useLocation()
    console.log(data.state.user)

    return ( 
      
        
      <div className="bg-black p-16">
        <div className="bg-[#efefef] p-10 broder rounded-md">
          {/*header*/}
          <Header  username={data.state.user}/>
          {/*card*/}
            <div className="flex justify-between gap-7 my-5 flex-wrap">
             <Card bgcolor={"#8272DA"} title={"23"} subtitle={"chennai"}></Card>
             <Card bgcolor={"#FD6663"} title={"July"} subtitle={"24.00.00"}></Card>
             <Card bgcolor={"#FCA201"} title={"Built Using"} subtitle={"React"}></Card>          
            </div>
            {/*todo Container*/}
            <TodoContainer/>
            
        </div>
      </div>    
    
    )
}

export default Landing 