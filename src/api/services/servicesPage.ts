import { BaseWPSchema, GalleryPageSchema, ProcessPageSchema } from "@/types";
import { endPoints } from "../endpoint";
import { fetchApiPageSlug } from "../instance";

export async function getPageNosotros() {
  const dataApi =await fetchApiPageSlug(endPoints.nosotros)
  const{data} =BaseWPSchema.safeParse(dataApi) 
  return data
}

export async function  getPageProceso(){
  const dataApi =await fetchApiPageSlug(endPoints.proceso)
  const{data} =ProcessPageSchema.safeParse(dataApi) 
  return data
}


export async function getPageBlog () {
  const dataApi =await fetchApiPageSlug(endPoints.proceso)
  const{data} =ProcessPageSchema.safeParse(dataApi) 
  return data
}

export async function getPageGaleria() {
  const dataApi = await fetchApiPageSlug(endPoints.galeria)
  const {data} = GalleryPageSchema.safeParse(dataApi)
  return data
}

export async function getPageMenu() {
  const dataApi = await fetchApiPageSlug(endPoints.menu)
  const {data} = BaseWPSchema.safeParse(dataApi)
  return data
}