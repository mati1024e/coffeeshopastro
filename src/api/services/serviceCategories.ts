

import {  fetchApiUrl } from "../instance";
import { endPoints } from "../endpoint";
import { CategoriaSlugSchema,CategorySchemma, PostSchema, PostsSchema } from "@/types";

export async function getCategoriesSlug  () {
    //Field slug solo trae el slug de la cagtegoria =?  cafe y comida => Slug: "cafe-y-comida"
    const  res = await fetchApiUrl(`/${endPoints.categorias}?_fields=slug`)
    const  {data} = CategoriaSlugSchema.safeParse(res)
    return data 
}  

export async function getIdCategoryBySlug(slug:string) {
    const res = await fetchApiUrl(`/${endPoints.categorias}?slug=${slug}`)
    const data = CategorySchemma.parse(res[0])
    return data
}

export async function getPostByIdCategory(idCategory:string) {
    console.log(`/posts?categories=${idCategory}`)
    
    const res = await fetchApiUrl(`/posts?categories=${idCategory}`)
    const {data} =PostsSchema.safeParse(res)
    return data 
}