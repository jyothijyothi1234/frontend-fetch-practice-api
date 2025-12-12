import React, {  useEffect,useState  } from "react";

import {useList} from "../hooks/useList"


function UserList(){


    const {getFetch,postsFetch,patchFetch,deletedFetch}=useList()

    const[body,setBody]=useState("");
    const[title,setTitle]=useState("");
    const[first,setFirst]=useState([]);
    const[editIndex,setEditIndex]=useState(null);
    const[message,setMessage]=useState("")

    const handlerAdd=()=>{
       const newData={
           title: title,
           body:body
        }

        postsFetch(newData).then((responseData)=>setFirst([...first,responseData]))

        setMessage("Post has been successfully added!")
   
        setTitle("");
        setBody("");
    }

    const handlerEdit=(indexOf)=>{

       setBody(first[indexOf].body) ;
       setTitle(first[indexOf].title) ;
setEditIndex(indexOf)

    }


    const handlerSave=()=>{

        const id = first[editIndex].id; // Needed for PATCH API

        const updatedData = {
            title: title,
            body: body,
          };
          
          patchFetch(id, updatedData).then((updatedResponse) => {
            const newStore = [...first];
            newStore[editIndex] = updatedResponse;
            setFirst(newStore);
          });
          
        setMessage("Data has been successfully updated!")

        setTitle("");
        setBody("");
    }
   


    
    const handleDelete = (indexOf) => {
        const id = first[indexOf].id; // IMPORTANT: DELETE needs id

        deletedFetch(id).then(() => {
            setFirst(first.filter((_, index) => index !== indexOf));
        });

        setMessage("Post deleted successfully!");
    };

useEffect(()=>{

    getFetch().then((data)=>setFirst(data))

},[])

    return(

        <div>

            <input    type="text"  value={title}  onChange={(e)=>setTitle(e.target.value)}  />
            <input    type="text"  value={body}  onChange={(e)=>setBody(e.target.value)}  />

            <button   onClick={handlerAdd}>Add</button>
            <button  onClick={handlerSave}>save</button>

            {
                first.map((item,index)=>(
                <div  key={item.id}>
                    <h1>{item.title}</h1>
                    <p>{item.body}</p>
                    <button  onClick={()=>handlerEdit(index)}>edit</button>
                    <button  onClick={()=>handleDelete(index)}>delete</button>
                    </div>
                )
                    )
            }

            {
                message&&<h1>{message}</h1>
            }
        </div>
    )
}

export default UserList;