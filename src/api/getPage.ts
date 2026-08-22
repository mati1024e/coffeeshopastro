import { BaseWPSchema } from "@/types"

const urlSlug = "http://coffeeshop.local/wp-json/wp/v2/pages?slug=nosotros"
const urlMain = "http://coffeeshop.local/wp-json/wp/v2/pages?slug="
export async function getPageWp(page:string){
    // &_embed es para evitar un segundo llamado para conseguir la img urlMain+`${page}&_embed`
   const dataFetch = await fetch(urlMain+`${page}`)
   const json = await dataFetch.json()
   const {data} = BaseWPSchema.safeParse(json[0])

   return data
}
