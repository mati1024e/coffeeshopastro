const url = import.meta.env.API_URL;

const ApiURL = `${import.meta.env.API_URL}/pages?slug=`

export const fetchApiPageSlug =async (endPoints:string)=>{
    const fetchApi  = await fetch(ApiURL+endPoints)
    const jsonData = await fetchApi.json()
    return jsonData[0]
}

export const fetchApiUrl= async(endPoints:string)=>{
    const fetchApi  = await fetch(url+endPoints)
   
    
    const jsonData = await fetchApi.json()

    
    return jsonData
}