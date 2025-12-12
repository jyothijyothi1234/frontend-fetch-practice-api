

import React, { useContext} from "react";
import {CreateContext} from "../context/PostsContext"

export function useList(){
  

             
   return  useContext(CreateContext)

   

}