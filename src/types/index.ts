import { z } from "astro/zod";

const imageSchema = z.object({
  url: z.string(),
  width: z.number(),
  height: z.number(),
});

const featuredImagesSchema = z.object({
  thumbnail: imageSchema,
  medium: imageSchema,
  medium_large: imageSchema,
  large: imageSchema,
  full: imageSchema,
});

export const BaseWPSchema = z.object({
  id: z.number(),
  slug: z.string(),
  title: z.object({
    rendered: z.string(),
  }),
  content: z.object({
    rendered: z.string(),
  }),
  featured_images: featuredImagesSchema,
  acf: z.object({
    subtitle: z.string(),
  }),
});

const gallerySchema = z.object({
  large: imageSchema,
  full: imageSchema,
});

export const GalleryPageSchema = BaseWPSchema.extend({
  gallery: z.array(gallerySchema),
});

const processSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string(),
});

export const ProcessPageSchema = BaseWPSchema.extend({
  acf: z
    .object({
      subtitle: z.string(),
    })
    .catchall(processSchema),
});

export const CategorySchemma = z.object({
  id: z.number(),
  name: z.string(),
  slug: z.string(),
});

export const CategoriaSlugSchema = z.array(
  CategorySchemma.pick({
    slug: true,
  }),
);

const CategoriesSchema = z.array(CategorySchemma);

//Con omit omite el acf de la BaseWPSchema
export const PostSchema = BaseWPSchema.omit({
  acf: true,
}).extend({
  date: z.string(),
  category_details: CategoriesSchema,
});
// Posts Schema  lo convierte en un arreglo que tiene que tener todo esos campos
export const PostsSchema = z.array(PostSchema);

const MenuItemSchema = BaseWPSchema.pick({
  title: true,
  featured_images: true,
}).extend({
  acf: z.object({
    description: z.string(),
    price: z.coerce.number(),
  }),
});

export const MenuItemsSchema = z.array(MenuItemSchema);

const MarkerSchema = z.object({
  label: z.string(),
  lat: z.number(),
  lng: z.number(),
});

const LocationSchema = z.object({
  lat: z.number(),
  lng: z.number(),
  zoom: z.number(),
  markers:z.array(MarkerSchema)
});

export const ContactPageSchema =  BaseWPSchema.extend({
    acf:z.object({
        subtitle:z.string()
    }).catchall(LocationSchema)
})

export type Post = z.infer<typeof PostSchema>;
export type Gallery = z.infer<typeof gallerySchema>;
export type FeatureImages = z.infer<typeof featuredImagesSchema>;
