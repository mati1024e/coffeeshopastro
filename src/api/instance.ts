const url = import.meta.env.API_URL;

const ApiURL = `${import.meta.env.API_URL}/pages?slug=`

export const fetchApi =async (endPoints:string)=>{
    const fetchApi  = await fetch(ApiURL+endPoints)
    const jsonData = await fetchApi.json()
    return jsonData
}