import React,{useEffect, useState} from "react";


function FetchingGet(){


    const[data,setData]=useState([]);


    useEffect(()=>{

        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((response)=>response.json())
        .then((data)=>setData(data))


    },[])

   
    return(
        <div>
            <h1>get fetching</h1>
            {
                data.map((item)=>(

           <li  key={item.id}>
           
            <h1>{item.title}</h1>
<p>{item.body}</p>


            </li>
                ))
            }
        </div>
    )
}


export default FetchingGet;