import { BaseWPSchema, processPageSchema } from "@/types";

const url = import.meta.env.API_URL;
const urlMain = `${import.meta.env.API_URL}/pages?slug=`;
export async function getPageWp(page: string) {
  // &_embed es para evitar un segundo llamado para conseguir la img urlMain+`${page}&_embed`
  const dataFetch = await fetch(urlMain + `${page}`);
  const json = await dataFetch.json();
  let data;
  switch (page) {
    case "nosotros":
      data = BaseWPSchema.safeParse(json[0]);
      break;

    case "proceso":
      data = processPageSchema.safeParse(json[0]);
      break;
  }

  return data;
}
