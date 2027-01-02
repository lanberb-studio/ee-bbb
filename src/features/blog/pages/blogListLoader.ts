import type { LoaderFunctionArgs } from "react-router";
import { apiFetchContext } from "../../_/utils/apiFetchContext";
import { createBlogApi } from "../utils/api";

export const blogListLoader = async ({ context }: LoaderFunctionArgs) => {
  const response = await createBlogApi(context.get(apiFetchContext)).index.$get();
  if (!response.ok) {
    throw new Error(`記事の一覧を取得できません: ${response.status}`);
  }
  return response.json();
};
