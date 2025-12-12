import {endPoints} from "./endpoints";


export const getFetch=async ()=>{

try{

   const response= await fetch(endPoints.GET_POSTS);

   if (!response.ok) {
      throw new Error("Fetching request failed");
   }
   const data=  await response.json();
   return data
}catch(error){

   console.log(error)
}
 
}



export const postsFetch=async (postData)=>{

   try{

     const response= await fetch(endPoints.POST_POSTS,{
      method:"POST",
      headers:{
         "Content-Type": "application/json"
      },

      body:JSON.stringify(
         postData)
     })

     if (!response.ok) {
      throw new Error("Post request failed");
   }

     const data= await response.json()

     return data
   }catch(error){
   
      console.log(error)
   }
    
   }
   

   export const patchFetch=async (id,updatedData)=>{

try{

   const response=await fetch(endPoints.PATCH_POSTS(id),{

      method:"PATCH",
      headers:{

         "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedData)
   })
   

   if (!response.ok) {
      throw new Error("Patch request failed");
   }
const data=  await response.json()
return data

}catch(error){

   console.log(error)
}

   }


   export const deletedFetch=async (id)=>{


      try{
         const response=await fetch(endPoints.DELETE_POSTS(id),{
            method:"DELETE",
         
         })

         if (!response.ok) {
            throw new Error("Delete request failed");
         }
         const  data=  await response.json()
         return data

      }catch (error) {
       console.log(error);
   }
      

}


