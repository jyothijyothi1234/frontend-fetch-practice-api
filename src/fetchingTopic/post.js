import React, { useState } from "react";

function PostingData() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [store, setStore] = useState([]);
  const[body,setBody]=useState("")

  const handler = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        //THIS IS U R INPUTFIELD DATA WHAT WE ARE SENDING THAT TITLE AND IF WE NEED FROM ANOTHERE INPUT FIELD WE CAN POST THE BODY ALSO
        title,
        body,


        /*
        // THIS WAY ALSO WE CAN SEE LIKE WE CAN KEEP DEFAULT BELOW EXAMPLES
        title,
        body:" This is a body"*/
      }),
    })
      .then((response) => response.json())
      .then((data) => {

        // EXTRA LINE WE CAN ADD AND SEE THAT DATA STORED IN ANOTHERE USESTATE THAT DATA
        setStore(data);
        // THIS MESSAGE WE NEED TO KEEP COMPULSARY TO SEE IT IS POSTED ARE NOT 
        setMessage("post is created successfully");
      })
      .catch((error) => console.error("error posting the data", error));
  };
  return (
    <div>
      <h1>posting data</h1>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />


<input
        type="text"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button onClick={handler}>submit</button>
      {message && <h1>{message}</h1>}


//IF THAT DATA IS POSTED THEN WE CAN SEE IN THIS WAY IS DATA IS POSTED ARE NOT BELOW CODE  THIS CODE IS OPTIONAL TO CHECK FOR U R SELF 

      {store && (
        <div>
          <h1>{store.title}</h1>
          <p>{store.body}</p>
        </div>
      )}
    </div>
  );
}

export default PostingData;
