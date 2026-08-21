const urlSlug = "http://coffeeshop.local/wp-json/wp/v2/pages?slug=nosotros"
const urlMain = "http://coffeeshop.local/wp-json/wp/v2/pages?slug="
export async function getPageWp(page:string){
    
   const data = await fetch(urlMain+`${page}`)
   const json = await data.json()
   return json
}
