import { defineAction } from "astro:actions";
import { z } from "astro/zod";
import { nullToEmptyString } from "@/helpers";


export const contact = {
  sendEmail: defineAction({
    accept: "form",
    input: z.object({
      name: z.preprocess(
        nullToEmptyString,
        z.string().trim().min(1, { error: "El nombre no puede ir vacio" }),
      ),
      email: z.preprocess(
        nullToEmptyString,
        z.email().trim().min(1, { error: "El Email no puede ir vacio" }),
      ),
      message:z.preprocess(
        nullToEmptyString,
        z.string().trim().min(1, { error: "El mensaje no puede ir vacio" }),
      ),
        subject:z.preprocess(
        nullToEmptyString,
        z.string().trim().min(1, { error: "El mensaje no puede ir vacio" }),
      ),

    }),
    handler: async (input) => {
     const url = `${import.meta.env.API_URL_HOME}/wp-json/contact-form-7/v1/contact-forms/141/feedback`

     const formdata = new FormData()
     formdata.append('your-name',input.name)
     formdata.append('your-email',input.email)
     formdata.append('your-subject',input.subject)
     formdata.append('your-message',input.message)
     formdata.append('_wpcf7_unit_tag','wpcf7-1')
     const res = await  fetch(url,{
        method:'POST',
        body:formdata
     })
     const json = await res.json()
     console.log(json)
     
    },
  }),
};
