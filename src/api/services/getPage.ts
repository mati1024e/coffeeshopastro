import { BaseWPSchema } from "@/types";
import { endPoints } from "../endpoint";
import { fetchApi } from "../instance";
export async function getPageNosotros() {
  const dataApi = fetchApi(endPoints.nosotros)
  const{data} =BaseWPSchema.safeParse(dataApi[0]) 
  return data
}

