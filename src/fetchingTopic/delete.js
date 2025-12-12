import React, { useState } from "react";

function Deleting() {
  const [error, setError] = useState("");
  const handler = () => {
    fetch("https://jsonplaceholder.typicode.com/posts/2", {
      method: "DELETE",
    })
      .then((response) => {
        if (response.ok) {
          setError(" post is sucessfully deleted");
        }
      })
      .catch((error) => console.log("deleted the post", error));
  };

  return (
    <div>
      <h1>deleting</h1>
      <button onClick={handler}>submit</button>
      {error && <h1>{error}</h1>}
    </div>
  );
}

export default Deleting;
