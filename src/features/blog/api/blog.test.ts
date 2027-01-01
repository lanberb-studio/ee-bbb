import { describe, expect, it } from "vitest";
import { handleRequestListBlog, ListBlogResponse } from "./blog";

describe("handleRequestListBlog", () => {
  it("記事の一覧を、公開日の古い順に返す", async () => {
    const response = handleRequestListBlog(new Request("https://example.com/api/blogs"));
    const { blogs } = ListBlogResponse.parse(await response.json());

    expect(blogs.map((blog) => blog.id)).toContain("ee-bbb");
    const times = blogs.map((blog) => new Date(blog.publishedAt).getTime());
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });
});
