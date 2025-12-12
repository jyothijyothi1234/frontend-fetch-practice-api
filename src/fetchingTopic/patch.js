import React,{useState} from "react";



function Patching(){


    const[state,setState]=useState("");
    const[message,setMessage]=useState("")

    const handler=()=>{


        fetch("https://jsonplaceholder.typicode.com/posts/2",{

        method:"PATCH",
        headers:{

            "Content-Type":"application/json"
        },
        body: JSON.stringify({

            state   // ONLY ONE FIELD 
        })
        })


        .then((response)=>response.json())
        .then((data)=>setMessage("patch is successfully"))
        .catch((error)=>console.log("here is error message",error))
    }




    return(

        <div>

            <h1>patching data</h1>
            <input    type="text"  value={state}  onChange={(e)=>setState(e.target.value)}  />
            <button   onClick={handler}>submit</button>

            {
                message&&<h1>{message}</h1>
            }
        </div>
    )
}


export default Patching