import type { LoaderFunctionArgs } from "react-router";
import { apiFetchContext } from "../../_/utils/apiFetchContext";
import type { TypeListBlogResponse } from "../api/blog";

export const blogListLoader = async ({ context }: LoaderFunctionArgs): Promise<TypeListBlogResponse> => {
  const response = await context.get(apiFetchContext)("/api/blogs");
  return response.json();
};
