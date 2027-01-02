import { describe, expect, it } from "vitest";
import { blogs as api, ListBlogResponse } from "./server";

describe("blogs", () => {
  it("記事の一覧を、公開日の古い順に返す", async () => {
    const response = await api.request("/");
    const { blogs } = ListBlogResponse.parse(await response.json());

    expect(blogs.map((blog) => blog.id)).toContain("ee-bbb");
    const times = blogs.map((blog) => new Date(blog.publishedAt).getTime());
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });
});
