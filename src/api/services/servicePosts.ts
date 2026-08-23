import { PostsSchema } from "@/types";
import {  fetchApiUrl } from "../instance";


export async function getPosts() {
  const dataApi =await fetchApiUrl('/posts')
  const{data} =PostsSchema.safeParse(dataApi) 
  return data
}