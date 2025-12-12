import { createContext } from "react";
import { getFetch } from "../apis/postsApi";
import {postsFetch} from "../apis/postsApi";
import {patchFetch}  from "../apis/postsApi";
import {deletedFetch} from "../apis/postsApi"
export  const CreateContext=createContext();

export function PostsContext({children}){

    return(

        <div>

            <CreateContext.Provider   value={{getFetch,postsFetch,patchFetch,deletedFetch}}  >
            {children}
            </CreateContext.Provider>
        </div>
    )
}