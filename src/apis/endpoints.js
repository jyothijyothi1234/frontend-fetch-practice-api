
import BASEURL  from "./baseurl"
export const endPoints={

GET_POSTS:`${BASEURL}/posts`,
POST_POSTS:`${BASEURL}/posts`,
DELETE_POSTS: (id)=>  `${BASEURL}/posts/${id}`,
PATCH_POSTS:  (id)=> `${BASEURL}/posts/${id}`

}