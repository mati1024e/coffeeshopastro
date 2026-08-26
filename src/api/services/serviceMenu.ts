import { MenuItemsSchema } from "@/types";
import {  fetchApiUrl } from "../instance";
export async function getMenuCafe() {
    const dataApi = await fetchApiUrl('/products?product_categories=5')
    const {data} =  MenuItemsSchema.safeParse(dataApi)
    return data
}

export async function getMenuFood() {
    const dataApi = await fetchApiUrl('/products?product_categories=6')
    const {data} =  MenuItemsSchema.safeParse(dataApi)
    return data
}
