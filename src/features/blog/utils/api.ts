import { hc } from "hono/client";
import type { ApiFetch } from "../../_/utils/apiFetchContext";
import type { blogs } from "../api/blog";

export const createBlogApi = (fetch: ApiFetch) => hc<typeof blogs>("/api/blogs", { fetch });
