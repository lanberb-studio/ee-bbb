import { hc } from "hono/client";
import type { ApiFetch } from "../_/api";
import type { blogs } from "./api/blog";

export const createBlogApi = (fetch: ApiFetch) => hc<typeof blogs>("/api/blogs", { fetch });
