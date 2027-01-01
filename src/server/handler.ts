import { ListBlogResponse } from "./schema";

interface BlogMeta {
  title: string;
  publishedAt: string;
  updatedAt: string;
}

export const handleRequestListBlog = (_req: Request): Response => {
  const blogModules = import.meta.glob<{ meta: BlogMeta }>("../../static/blogs/*.mdx", {
    eager: true,
  });

  const blogs = Object.entries(blogModules)
    .map(([path, blog]) => {
      const id = path.replace("../../static/blogs/", "").replace(".mdx", "");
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

  return Response.json(ListBlogResponse.parse({ blogs }));
};
