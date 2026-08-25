import { PostSchema, PostsSchema } from "@/types";
import {  fetchApiUrl } from "../instance";


export async function getPosts() {
  const dataApi =await fetchApiUrl('/posts')
  const{data} =PostsSchema.safeParse(dataApi) 
  return data
}

export async function getPostSlug(slug:string) {
  const dataApi = await fetchApiUrl(`/posts?slug=${slug}`)
  const {data} = PostSchema.safeParse(dataApi[0])
  return data
  
}

