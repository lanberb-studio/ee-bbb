import { Hono } from "hono";
import { z } from "zod";

export const GetBlogResponse = z.object({
  id: z.string(),
  title: z.string(),
  publishedAt: z.string(),
  updatedAt: z.string(),
  content: z.string(),
});
export type TypeGetBlogResponse = z.infer<typeof GetBlogResponse>;

export const ListBlogResponse = z.object({
  blogs: GetBlogResponse.omit({ content: true }).array(),
});
export type TypeListBlogResponse = z.infer<typeof ListBlogResponse>;

interface BlogMeta {
  title: string;
  publishedAt: string;
  updatedAt: string;
}

export const blogs = new Hono().get("/", (c) => {
  const blogModules = import.meta.glob<{ meta: BlogMeta }>("../../../../static/blogs/*.mdx", {
    eager: true,
  });

  const list = Object.entries(blogModules)
    .map(([path, blog]) => {
      const id = path.replace("../../../../static/blogs/", "").replace(".mdx", "");
      return {
        id,
        title: blog.meta.title,
        publishedAt: blog.meta.publishedAt,
        updatedAt: blog.meta.updatedAt,
      };
    })
    .sort((a, b) => {
      return new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime();
    });

  return c.json(ListBlogResponse.parse({ blogs: list }));
});
